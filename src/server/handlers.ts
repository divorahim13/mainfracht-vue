import { createShipmentSchema, updateShipmentSchema } from "../domain/schemas.js";
import type { DockBay, FleetMetrics, Shipment } from "../domain/types.js";
import {
  computeFleetMetrics,
  filterAndSortShipments,
  INITIAL_DOCKS,
  INITIAL_SHIPMENTS,
  reconcileDocks,
  validateDockAssignment,
} from "../domain/yardLogic.js";

export interface ApiResult<T = unknown> {
  status: number;
  body: T;
}

interface YardStoreState {
  docks: DockBay[];
  shipments: Shipment[];
}

const globalRef = globalThis as unknown as {
  __mainfrachtStore?: YardStoreState;
};

function createSeedState(): YardStoreState {
  const shipments = INITIAL_SHIPMENTS.map((item) => ({ ...item }));
  const baseDocks = INITIAL_DOCKS.map((dock) => ({ ...dock }));
  return {
    shipments,
    docks: reconcileDocks(baseDocks, shipments),
  };
}

function getStore(): YardStoreState {
  if (!globalRef.__mainfrachtStore) {
    globalRef.__mainfrachtStore = createSeedState();
  }
  return globalRef.__mainfrachtStore;
}

/** Export current shipments array for stateless cookie serialization across cold starts. */
export function exportYardShipments(): Shipment[] {
  return getStore().shipments.map((s) => ({ ...s }));
}

/** Rehydrate in-memory yard store from previously persisted shipments array. */
export function hydrateYardShipments(shipments: Shipment[]): void {
  if (!Array.isArray(shipments) || shipments.length === 0) return;
  const baseDocks = INITIAL_DOCKS.map((dock) => ({ ...dock }));
  globalRef.__mainfrachtStore = {
    shipments: shipments.map((s) => ({ ...s })),
    docks: reconcileDocks(baseDocks, shipments),
  };
}

function getSnapshot(): {
  docks: DockBay[];
  shipments: Shipment[];
  metrics: FleetMetrics;
} {
  const store = getStore();
  store.docks = reconcileDocks(store.docks, store.shipments);
  return {
    docks: store.docks,
    shipments: store.shipments,
    metrics: computeFleetMetrics(store.docks, store.shipments),
  };
}

/** Reset in-memory yard data back to seeded Frankfurt hub fixtures. */
export function resetYardStore(): ApiResult {
  globalRef.__mainfrachtStore = createSeedState();
  return { status: 200, body: { ok: true, ...getSnapshot() } };
}

/** Healthcheck endpoint returning server readiness and live counts. */
export function handleHealth(): ApiResult {
  const { docks, shipments, metrics } = getSnapshot();
  return {
    status: 200,
    body: {
      ok: true,
      service: "mainfracht-vue-api",
      region: "fra1",
      timestamp: new Date().toISOString(),
      shipmentsCount: shipments.length,
      docksCount: docks.length,
      dockUtilizationPct: metrics.dockUtilizationPct,
    },
  };
}

/** OpenAPI 3.1.0 specification for MainFracht Vue REST endpoints. */
export function handleOpenApi(): ApiResult {
  return {
    status: 200,
    body: {
      openapi: "3.1.0",
      info: {
        title: "MainFracht Vue Yard & Dock API",
        version: "1.0.0",
        description:
          "REST API for shipment dispatch, Tor R1-R8 dock allocation, and ergonomic GUI-PoC yard telemetry.",
        contact: { email: "divo732@gmail.com", url: "https://devdivo.my.id" },
      },
      paths: {
        "/api/health": {
          get: {
            summary: "Service health & telemetry counters",
            responses: { "200": { description: "Healthy service status" } },
          },
        },
        "/api/docks": {
          get: {
            summary: "List dock bays R1-R8 with live utilization",
            responses: { "200": { description: "Array of dock bays & fleet KPIs" } },
          },
        },
        "/api/shipments": {
          get: {
            summary: "Query & sort yard shipments",
            parameters: [
              { name: "status", in: "query", schema: { type: "string" } },
              { name: "priority", in: "query", schema: { type: "string" } },
              { name: "q", in: "query", schema: { type: "string" } },
            ],
            responses: { "200": { description: "Filtered shipments & fleet metrics" } },
          },
          post: {
            summary: "Register a new incoming freight shipment",
            responses: {
              "201": { description: "Created shipment" },
              "400": { description: "Validation failed" },
              "409": { description: "Dock conflict" },
            },
          },
        },
        "/api/shipments/{id}": {
          patch: {
            summary: "Update status, delay, or dock allocation",
            parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
            responses: {
              "200": { description: "Updated shipment" },
              "404": { description: "Shipment not found" },
              "409": { description: "Dock occupied or overweight" },
            },
          },
          delete: {
            summary: "Remove a shipment record",
            parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
            responses: {
              "200": { description: "Shipment removed" },
              "404": { description: "Shipment not found" },
            },
          },
        },
        "/api/reset": {
          post: {
            summary: "Restore seeded Frankfurt Hub demo dataset",
            responses: { "200": { description: "Dataset restored" } },
          },
        },
      },
    },
  };
}

/** List dock bays and KPIs. */
export function handleListDocks(): ApiResult {
  const { docks, metrics } = getSnapshot();
  return { status: 200, body: { docks, metrics } };
}

/** Filter and return shipments alongside docks and metrics. */
export function handleListShipments(query?: {
  status?: string;
  priority?: string;
  q?: string;
  exceptionFirst?: string;
}): ApiResult {
  const { docks, shipments, metrics } = getSnapshot();
  const filtered = filterAndSortShipments(shipments, {
    statusFilter: (query?.status as Shipment["status"] | "alle") || "alle",
    priorityFilter: (query?.priority as Shipment["priority"] | "alle") || "alle",
    searchQuery: query?.q || "",
    exceptionFirst: query?.exceptionFirst !== "false",
  });
  return {
    status: 200,
    body: {
      shipments: filtered,
      allShipmentsCount: shipments.length,
      docks,
      metrics,
    },
  };
}

/** Validate and insert a new shipment with optional dock assignment. */
export function handleCreateShipment(payload: unknown): ApiResult {
  const parsed = createShipmentSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      status: 400,
      body: {
        error: "validation_error",
        issues: parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })),
      },
    };
  }

  const store = getStore();
  const data = parsed.data;
  const now = new Date().toISOString();
  const newShipment: Shipment = {
    id: `shp-${Date.now().toString(36)}`,
    reference: data.reference.trim().toUpperCase(),
    carrier: data.carrier.trim(),
    licensePlate: data.licensePlate.trim().toUpperCase(),
    origin: data.origin.trim(),
    destination: data.destination.trim(),
    etaTime: data.etaTime,
    slotWindow: data.slotWindow,
    delayMinutes: data.delayMinutes ?? 0,
    weightTons: data.weightTons,
    pallets: data.pallets,
    priority: data.priority,
    status: data.status ?? "im_hof",
    dockId: data.dockId ?? null,
    notes: data.notes ?? "",
    updatedAt: now,
  };

  if (newShipment.dockId) {
    const targetDock = store.docks.find((d) => d.id === newShipment.dockId);
    const check = validateDockAssignment(newShipment, targetDock);
    if (!check.ok) {
      return {
        status: 409,
        body: { error: "dock_conflict", reason: check.reason },
      };
    }
  }

  store.shipments = [newShipment, ...store.shipments];
  const snap = getSnapshot();
  return {
    status: 201,
    body: { shipment: newShipment, ...snap },
  };
}

/** Partially update a shipment (dock allocation, status, delay, notes). */
export function handleUpdateShipment(id: string, payload: unknown): ApiResult {
  const parsed = updateShipmentSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      status: 400,
      body: {
        error: "validation_error",
        issues: parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })),
      },
    };
  }

  const store = getStore();
  const idx = store.shipments.findIndex((s) => s.id === id);
  if (idx === -1) {
    return { status: 404, body: { error: "not_found", id } };
  }

  const existing = store.shipments[idx];
  const patch = parsed.data;
  const candidate: Shipment = {
    ...existing,
    ...patch,
    updatedAt: new Date().toISOString(),
  };

  if (patch.dockId !== undefined && patch.dockId !== null) {
    const targetDock = store.docks.find((d) => d.id === patch.dockId);
    const check = validateDockAssignment(candidate, targetDock);
    if (!check.ok) {
      return {
        status: 409,
        body: { error: "dock_conflict", reason: check.reason },
      };
    }
  }

  if (candidate.status === "abgefertigt") {
    candidate.dockId = null;
  }

  store.shipments = store.shipments.map((s) => (s.id === id ? candidate : s));
  const snap = getSnapshot();
  return {
    status: 200,
    body: { shipment: candidate, ...snap },
  };
}

/** Delete a shipment and free its dock if occupied. */
export function handleDeleteShipment(id: string): ApiResult {
  const store = getStore();
  const exists = store.shipments.some((s) => s.id === id);
  if (!exists) {
    return { status: 404, body: { error: "not_found", id } };
  }

  store.shipments = store.shipments.filter((s) => s.id !== id);
  const snap = getSnapshot();
  return {
    status: 200,
    body: { deletedId: id, ...snap },
  };
}
