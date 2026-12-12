import { computed, ref } from "vue";
import { defineStore } from "pinia";
import type {
  ApiAuditEntry,
  CargoPriority,
  CreateShipmentInput,
  DockBay,
  ErgonomyMode,
  FleetMetrics,
  Lang,
  Shipment,
  ShipmentStatus,
  UpdateShipmentInput,
} from "../domain/types";
import { filterAndSortShipments, findRecommendedFreeDock } from "../domain/yardLogic";
import { DICTIONARIES } from "../i18n/dictionaries";

interface ApiResponsePayload {
  shipments?: Shipment[];
  shipment?: Shipment;
  docks?: DockBay[];
  metrics?: FleetMetrics;
  error?: string;
  reason?: string;
}

export type SidebarSection =
  | "dashboard"
  | "terminal"
  | "disposition"
  | "shipments"
  | "api"
  | "settings";

export const useLogisticsStore = defineStore("logistics", () => {
  const lang = ref<Lang>("de");
  const ergonomyMode = ref<ErgonomyMode>("dispatcher");
  const activeJourneyStep = ref<number>(0);
  const activeSection = ref<SidebarSection>("dashboard");
  const zoneFilter = ref<"alle" | DockBay["zone"]>("alle");
  const isMobileSidebarOpen = ref(false);
  const isSettingsDrawerOpen = ref(false);

  const docks = ref<DockBay[]>([]);
  const shipments = ref<Shipment[]>([]);
  const metrics = ref<FleetMetrics>({
    total: 0,
    atDock: 0,
    inYard: 0,
    delayed: 0,
    completed: 0,
    dockUtilizationPct: 0,
  });

  const searchQuery = ref("");
  const statusFilter = ref<ShipmentStatus | "alle">("alle");
  const priorityFilter = ref<CargoPriority | "alle">("alle");
  const exceptionFirst = ref(true);

  const selectedShipmentId = ref<string | null>(null);
  const selectedDockId = ref<string | null>(null);
  const isCreateModalOpen = ref(false);
  const isApiDrawerOpen = ref(false);

  const isLoading = ref(false);
  const apiError = ref<string | null>(null);
  const auditLog = ref<ApiAuditEntry[]>([]);
  const lastHealth = ref<Record<string, unknown> | null>(null);
  const openApiSpec = ref<Record<string, unknown> | null>(null);

  const t = computed(() => DICTIONARIES[lang.value]);

  const filteredDocks = computed(() =>
    zoneFilter.value === "alle"
      ? docks.value
      : docks.value.filter((d) => d.zone === zoneFilter.value),
  );

  const filteredShipments = computed(() =>
    filterAndSortShipments(shipments.value, {
      statusFilter: statusFilter.value,
      priorityFilter: priorityFilter.value,
      searchQuery: searchQuery.value,
      exceptionFirst: exceptionFirst.value,
    }),
  );

  const selectedShipment = computed(
    () => shipments.value.find((s) => s.id === selectedShipmentId.value) ?? null,
  );

  const selectedDock = computed(
    () => docks.value.find((d) => d.id === selectedDockId.value) ?? null,
  );

  const waitingShipments = computed(() =>
    filterAndSortShipments(shipments.value, {
      statusFilter: "alle",
      priorityFilter: "alle",
      searchQuery: "",
      exceptionFirst: true,
    }).filter((s) => !s.dockId && s.status !== "abgefertigt"),
  );

  function recordAudit(
    method: ApiAuditEntry["method"],
    path: string,
    status: number,
    latencyMs: number,
    summary: string,
  ): void {
    const entry: ApiAuditEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toLocaleTimeString("de-DE", { hour12: false }),
      method,
      path,
      status,
      latencyMs,
      summary,
    };
    auditLog.value = [entry, ...auditLog.value].slice(0, 20);
  }

  async function requestApi<T = ApiResponsePayload>(
    method: ApiAuditEntry["method"],
    path: string,
    body?: unknown,
    summary = "",
  ): Promise<{ ok: boolean; status: number; data: T }> {
    const started = performance.now();
    const res = await fetch(path, {
      method,
      headers: body !== undefined ? { "Content-Type": "application/json" } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    const latencyMs = Math.max(1, Math.round(performance.now() - started));
    const data = (await res.json()) as T;
    recordAudit(method, path, res.status, latencyMs, summary || `${res.status}`);
    return { ok: res.ok, status: res.status, data };
  }

  function applySnapshot(payload: ApiResponsePayload): void {
    if (payload.docks) docks.value = payload.docks;
    if (payload.shipments) shipments.value = payload.shipments;
    if (payload.metrics) metrics.value = payload.metrics;
  }

  async function loadYardData(): Promise<void> {
    isLoading.value = true;
    apiError.value = null;
    try {
      const { ok, data } = await requestApi<ApiResponsePayload>(
        "GET",
        "/api/shipments",
        undefined,
        "Loaded yard telemetry",
      );
      if (ok) {
        applySnapshot(data);
      } else {
        apiError.value = data.error ?? "Failed to load shipments";
      }
    } catch {
      apiError.value = "Network error while loading /api/shipments";
    } finally {
      isLoading.value = false;
    }
  }

  async function createShipment(input: CreateShipmentInput): Promise<boolean> {
    apiError.value = null;
    const { ok, data } = await requestApi<ApiResponsePayload>(
      "POST",
      "/api/shipments",
      input,
      `Created ${input.reference}`,
    );
    if (!ok) {
      apiError.value = data.reason
        ? `${t.value.drawer.conflictPrefix} ${t.value.reasons[data.reason] ?? data.reason}`
        : (data.error ?? "Validation failed");
      return false;
    }
    applySnapshot(data);
    isCreateModalOpen.value = false;
    return true;
  }

  async function updateShipment(id: string, patch: UpdateShipmentInput): Promise<boolean> {
    apiError.value = null;
    const { ok, data } = await requestApi<ApiResponsePayload>(
      "PATCH",
      `/api/shipments/${encodeURIComponent(id)}`,
      patch,
      patch.dockId ? `Assigned ${patch.dockId}` : `Updated ${id}`,
    );
    if (!ok) {
      apiError.value = data.reason
        ? `${t.value.drawer.conflictPrefix} ${t.value.reasons[data.reason] ?? data.reason}`
        : (data.error ?? "Update failed");
      return false;
    }
    applySnapshot(data);
    return true;
  }

  async function deleteShipment(id: string): Promise<boolean> {
    apiError.value = null;
    const { ok, data } = await requestApi<ApiResponsePayload>(
      "DELETE",
      `/api/shipments/${encodeURIComponent(id)}`,
      undefined,
      `Deleted ${id}`,
    );
    if (!ok) {
      apiError.value = data.error ?? "Delete failed";
      return false;
    }
    if (selectedShipmentId.value === id) {
      selectedShipmentId.value = null;
    }
    applySnapshot(data);
    return true;
  }

  async function autoAssignDock(shipment: Shipment): Promise<boolean> {
    const recommended = findRecommendedFreeDock(shipment, docks.value);
    if (!recommended) {
      apiError.value = t.value.reasons.dock_occupied;
      return false;
    }
    const ok = await updateShipment(shipment.id, {
      dockId: recommended.id,
      status: "an_rampe",
      delayMinutes: shipment.status === "verspaetet" ? 0 : shipment.delayMinutes,
    });
    if (ok) activeJourneyStep.value = 2;
    return ok;
  }

  async function releaseDock(dock: DockBay): Promise<boolean> {
    if (!dock.currentShipmentId) return false;
    return updateShipment(dock.currentShipmentId, {
      dockId: null,
      status: "abgefertigt",
    });
  }

  async function resetDemo(): Promise<void> {
    apiError.value = null;
    const { ok, data } = await requestApi<ApiResponsePayload>(
      "POST",
      "/api/reset",
      undefined,
      "Reset demo fixtures",
    );
    if (ok) {
      applySnapshot(data);
      selectedShipmentId.value = null;
      statusFilter.value = "alle";
      priorityFilter.value = "alle";
      searchQuery.value = "";
      activeJourneyStep.value = 0;
    }
  }

  async function checkHealth(): Promise<void> {
    const { ok, data } = await requestApi<Record<string, unknown>>(
      "GET",
      "/api/health",
      undefined,
      "Health telemetry probe",
    );
    if (ok) lastHealth.value = data;
  }

  async function fetchOpenApiSpec(): Promise<void> {
    const { ok, data } = await requestApi<Record<string, unknown>>(
      "GET",
      "/api/openapi",
      undefined,
      "Loaded OpenAPI 3.1 contract",
    );
    if (ok) openApiSpec.value = data;
  }

  function setErgonomyMode(mode: ErgonomyMode): void {
    ergonomyMode.value = mode;
    activeJourneyStep.value = 3;
    if (mode === "terminal") {
      activeSection.value = "terminal";
    } else if (activeSection.value === "terminal") {
      activeSection.value = "dashboard";
    }
  }

  function filterByStatus(status: ShipmentStatus | "alle"): void {
    statusFilter.value = status;
    activeJourneyStep.value = 0;
  }

  function clearFilters(): void {
    statusFilter.value = "alle";
    priorityFilter.value = "alle";
    zoneFilter.value = "alle";
    searchQuery.value = "";
  }

  function openDockAction(dock: DockBay): void {
    apiError.value = null;
    if (dock.state === "belegt" && dock.currentShipmentId) {
      selectedShipmentId.value = dock.currentShipmentId;
      return;
    }
    selectedDockId.value = dock.id;
  }

  async function assignShipmentToDock(shipmentId: string, dockId: string): Promise<boolean> {
    const ok = await updateShipment(shipmentId, {
      dockId,
      status: "an_rampe",
      delayMinutes: 0,
    });
    if (ok) {
      selectedDockId.value = null;
      activeJourneyStep.value = 2;
    }
    return ok;
  }

  async function toggleDockMaintenance(dockId: string, maintenance?: boolean): Promise<boolean> {
    apiError.value = null;
    const { ok, data } = await requestApi<ApiResponsePayload>(
      "PATCH",
      `/api/docks/${encodeURIComponent(dockId)}`,
      maintenance !== undefined ? { maintenance } : {},
      `Toggled maintenance for ${dockId}`,
    );
    if (!ok) {
      apiError.value = data.reason
        ? `${t.value.drawer.conflictPrefix} ${t.value.reasons[data.reason] ?? data.reason}`
        : (data.error ?? "Dock update failed");
      return false;
    }
    applySnapshot(data);
    selectedDockId.value = null;
    return true;
  }

  function selectSidebarSection(section: SidebarSection): void {
    activeSection.value = section;
    isMobileSidebarOpen.value = false;
    if (section === "terminal") {
      setErgonomyMode("terminal");
      return;
    }
    if (section === "api") {
      isApiDrawerOpen.value = true;
      return;
    }
    if (section === "settings") {
      isSettingsDrawerOpen.value = true;
      return;
    }
    if (section === "dashboard" || section === "disposition") {
      if (ergonomyMode.value === "terminal") {
        ergonomyMode.value = "dispatcher";
      }
    }
    if (typeof document !== "undefined") {
      const targetId =
        section === "disposition"
          ? "dock-board-section"
          : section === "shipments"
            ? "shipment-table-section"
            : null;
      if (targetId) {
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  }

  return {
    lang,
    ergonomyMode,
    activeJourneyStep,
    activeSection,
    zoneFilter,
    isMobileSidebarOpen,
    isSettingsDrawerOpen,
    docks,
    filteredDocks,
    shipments,
    filteredShipments,
    metrics,
    searchQuery,
    statusFilter,
    priorityFilter,
    exceptionFirst,
    selectedShipmentId,
    selectedShipment,
    selectedDockId,
    selectedDock,
    waitingShipments,
    isCreateModalOpen,
    isApiDrawerOpen,
    isLoading,
    apiError,
    auditLog,
    lastHealth,
    openApiSpec,
    t,
    loadYardData,
    createShipment,
    updateShipment,
    deleteShipment,
    autoAssignDock,
    releaseDock,
    resetDemo,
    checkHealth,
    fetchOpenApiSpec,
    setErgonomyMode,
    filterByStatus,
    clearFilters,
    openDockAction,
    assignShipmentToDock,
    toggleDockMaintenance,
    selectSidebarSection,
  };
});
