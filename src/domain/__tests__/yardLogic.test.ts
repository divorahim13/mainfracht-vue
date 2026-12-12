import { beforeEach, describe, expect, it } from "vitest";
import {
  computeFleetMetrics,
  filterAndSortShipments,
  findRecommendedFreeDock,
  INITIAL_DOCKS,
  INITIAL_SHIPMENTS,
  reconcileDocks,
  validateDockAssignment,
} from "../yardLogic";
import {
  handleCreateShipment,
  handleHealth,
  handleToggleDockMaintenance,
  handleUpdateShipment,
  resetYardStore,
} from "../../server/handlers";

describe("yardLogic domain functions", () => {
  it("reconciles dock states accurately against active shipments", () => {
    const docks = reconcileDocks(INITIAL_DOCKS, INITIAL_SHIPMENTS);
    const r1 = docks.find((d) => d.id === "R1");
    const r2 = docks.find((d) => d.id === "R2");
    const r6 = docks.find((d) => d.id === "R6");

    expect(r1?.state).toBe("belegt");
    expect(r1?.currentShipmentId).toBe("shp-101");
    expect(r2?.state).toBe("frei");
    expect(r2?.currentShipmentId).toBeNull();
    expect(r6?.state).toBe("wartung");
  });

  it("prevents assigning a shipment to a maintenance or overweight bay", () => {
    const heavyShipment = INITIAL_SHIPMENTS[0];
    const maintDock = INITIAL_DOCKS.find((d) => d.id === "R6");
    expect(validateDockAssignment(heavyShipment, maintDock)).toEqual({
      ok: false,
      reason: "dock_maintenance",
    });

    const tooHeavy = { ...heavyShipment, id: "test-heavy", weightTons: 48 };
    const bayFree44t = INITIAL_DOCKS.find((d) => d.id === "R4");
    expect(validateDockAssignment(tooHeavy, bayFree44t)).toEqual({
      ok: false,
      reason: "weight_exceeded",
    });
  });

  it("sorts delayed shipments first in exception-first mode and recommends cool docks for cold chain", () => {
    const sorted = filterAndSortShipments(INITIAL_SHIPMENTS, {
      statusFilter: "alle",
      priorityFilter: "alle",
      searchQuery: "",
      exceptionFirst: true,
    });

    expect(sorted[0].status).toBe("verspaetet");
    expect(sorted[sorted.length - 1].status).toBe("abgefertigt");

    const reconciled = reconcileDocks(INITIAL_DOCKS, INITIAL_SHIPMENTS);
    const coldShipment = INITIAL_SHIPMENTS.find((s) => s.id === "shp-107")!;
    const recommended = findRecommendedFreeDock(coldShipment, reconciled);
    expect(recommended?.zone).toBe("Kühl-Sektor");
  });

  it("computes accurate fleet KPIs", () => {
    const docks = reconcileDocks(INITIAL_DOCKS, INITIAL_SHIPMENTS);
    const metrics = computeFleetMetrics(docks, INITIAL_SHIPMENTS);
    expect(metrics.delayed).toBe(2);
    expect(metrics.atDock).toBe(3);
    expect(metrics.inYard).toBe(2);
    expect(metrics.dockUtilizationPct).toBeGreaterThan(0);
  });
});

describe("REST API shared handlers", () => {
  beforeEach(() => {
    resetYardStore();
  });

  it("returns healthy telemetry on GET /api/health", () => {
    const res = handleHealth();
    expect(res.status).toBe(200);
    expect((res.body as { ok: boolean }).ok).toBe(true);
  });

  it("creates and assigns a shipment via handlers", () => {
    const created = handleCreateShipment({
      reference: "MF-2027-777",
      carrier: "MainExpress Logistics",
      licensePlate: "F-ME 7701",
      origin: "Kassel",
      destination: "Frankfurt-Süd",
      etaTime: "16:20",
      slotWindow: "16:00-16:45",
      weightTons: 14.5,
      pallets: 20,
      priority: "express",
      status: "im_hof",
      dockId: null,
      notes: "Vitest handler flow",
    });
    expect(created.status).toBe(201);
    const createdId = (created.body as { shipment: { id: string } }).shipment.id;

    const assigned = handleUpdateShipment(createdId, {
      dockId: "R2",
      status: "an_rampe",
    });
    expect(assigned.status).toBe(200);
    expect((assigned.body as { shipment: { dockId: string | null } }).shipment.dockId).toBe("R2");
  });

  it("toggles maintenance on unoccupied bays and blocks maintenance on occupied bays", () => {
    const openedR6 = handleToggleDockMaintenance("R6", false);
    expect(openedR6.status).toBe(200);
    const r6 = (openedR6.body as { dock: { state: string } }).dock;
    expect(r6.state).toBe("frei");

    const blockedR1 = handleToggleDockMaintenance("R1", true);
    expect(blockedR1.status).toBe(409);
  });
});
