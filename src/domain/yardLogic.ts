import type {
  CargoPriority,
  DockBay,
  FleetMetrics,
  Shipment,
  ShipmentStatus,
} from "./types";

export const INITIAL_DOCKS: DockBay[] = [
  { id: "R1", code: "Tor R1", zone: "Nord", maxTons: 40, state: "belegt", currentShipmentId: "shp-101" },
  { id: "R2", code: "Tor R2", zone: "Nord", maxTons: 40, state: "frei", currentShipmentId: null },
  { id: "R3", code: "Tor R3", zone: "Nord", maxTons: 32, state: "belegt", currentShipmentId: "shp-102" },
  { id: "R4", code: "Tor R4", zone: "Süd", maxTons: 44, state: "frei", currentShipmentId: null },
  { id: "R5", code: "Tor R5", zone: "Süd", maxTons: 44, state: "belegt", currentShipmentId: "shp-103" },
  { id: "R6", code: "Tor R6", zone: "Süd", maxTons: 32, state: "wartung", currentShipmentId: null },
  { id: "R7", code: "Tor R7", zone: "Kühl-Sektor", maxTons: 40, state: "belegt", currentShipmentId: "shp-104" },
  { id: "R8", code: "Tor R8", zone: "Kühl-Sektor", maxTons: 40, state: "frei", currentShipmentId: null },
];

export const INITIAL_SHIPMENTS: Shipment[] = [
  {
    id: "shp-101",
    reference: "MF-2027-8841",
    carrier: "Rhenus Freight Rhein-Main",
    licensePlate: "F-RH 4420",
    origin: "Mannheim Hub",
    destination: "Frankfurt Cargo City Süd",
    etaTime: "08:15",
    slotWindow: "08:00 - 09:00",
    delayMinutes: 0,
    weightTons: 24.6,
    pallets: 32,
    priority: "express",
    status: "an_rampe",
    dockId: "R1",
    notes: "Zollfreigabe erteilt, Entladung läuft über Scanner-Spur A.",
    updatedAt: "2026-12-12T08:20:00.000Z",
  },
  {
    id: "shp-102",
    reference: "MF-2027-8842",
    carrier: "Dachser SE",
    licensePlate: "OF-DC 1908",
    origin: "Würzburg Logistikpark",
    destination: "Frankfurt Osthafen",
    etaTime: "08:40",
    slotWindow: "08:30 - 09:30",
    delayMinutes: 0,
    weightTons: 18.2,
    pallets: 26,
    priority: "normal",
    status: "an_rampe",
    dockId: "R3",
    notes: "Palettentausch an Rampe R3 bestätigt.",
    updatedAt: "2026-12-12T08:42:00.000Z",
  },
  {
    id: "shp-103",
    reference: "MF-2027-8843",
    carrier: "Kühne + Nagel Euro",
    licensePlate: "MZ-KN 7731",
    origin: "Mainz-Bischofsheim",
    destination: "Frankfurt Airport Gate 4",
    etaTime: "09:10",
    slotWindow: "09:00 - 10:00",
    delayMinutes: 35,
    weightTons: 31.4,
    pallets: 33,
    priority: "express",
    status: "verspaetet",
    dockId: "R5",
    notes: "Stau A66 Eschborner Dreieck · Rampenzeitfenster verlängert.",
    updatedAt: "2026-12-12T09:12:00.000Z",
  },
  {
    id: "shp-104",
    reference: "MF-2027-8844",
    carrier: "Nagel-Group Kühllogistik",
    licensePlate: "DA-NG 5104",
    origin: "Darmstadt Pharma-Werk",
    destination: "Kelsterbach Cold-Hub",
    etaTime: "09:20",
    slotWindow: "09:00 - 10:00",
    delayMinutes: 0,
    weightTons: 21.8,
    pallets: 28,
    priority: "kuehlkette",
    status: "an_rampe",
    dockId: "R7",
    notes: "Kühlkette konstant +4,2 °C · Pharma-Charge P-409.",
    updatedAt: "2026-12-12T09:24:00.000Z",
  },
  {
    id: "shp-105",
    reference: "MF-2027-8845",
    carrier: "DB Schenker Land",
    licensePlate: "F-SC 3180",
    origin: "Kassel Güterverkehrszentrum",
    destination: "Frankfurt Rödelheim Depot",
    etaTime: "09:45",
    slotWindow: "09:30 - 10:30",
    delayMinutes: 25,
    weightTons: 27.5,
    pallets: 30,
    priority: "express",
    status: "verspaetet",
    dockId: null,
    notes: "Wartet an Einfahrt Nord auf freie Schwerlast-Rampe (R2/R4).",
    updatedAt: "2026-12-12T09:30:00.000Z",
  },
  {
    id: "shp-106",
    reference: "MF-2027-8846",
    carrier: "Hellmann Worldwide",
    licensePlate: "GG-HW 6029",
    origin: "Groß-Gerau Hub",
    destination: "Frankfurt Höchst Industriepark",
    etaTime: "10:00",
    slotWindow: "10:00 - 11:00",
    delayMinutes: 0,
    weightTons: 14.9,
    pallets: 18,
    priority: "normal",
    status: "im_hof",
    dockId: null,
    notes: "Fahrer über Self-Check-in Terminal B eingecheckt (PIN #4821).",
    updatedAt: "2026-12-12T09:48:00.000Z",
  },
  {
    id: "shp-107",
    reference: "MF-2027-8847",
    carrier: "LKW Walter International",
    licensePlate: "WI-LW 9042",
    origin: "Wiesbaden Nord",
    destination: "Offenbach Logistik-Ost",
    etaTime: "10:30",
    slotWindow: "10:30 - 11:30",
    delayMinutes: 0,
    weightTons: 22.0,
    pallets: 24,
    priority: "kuehlkette",
    status: "im_hof",
    dockId: null,
    notes: "Bereit für Tor R8 im Kühl-Sektor.",
    updatedAt: "2026-12-12T09:55:00.000Z",
  },
  {
    id: "shp-108",
    reference: "MF-2027-8848",
    carrier: "DHL Freight Rheinland",
    licensePlate: "K-DH 2219",
    origin: "Köln Eifeltor",
    destination: "Frankfurt Cargo City Nord",
    etaTime: "11:15",
    slotWindow: "11:00 - 12:00",
    delayMinutes: 0,
    weightTons: 19.4,
    pallets: 22,
    priority: "normal",
    status: "geplant",
    dockId: null,
    notes: "Voravisiert per EDI-DESADV.",
    updatedAt: "2026-12-12T09:58:00.000Z",
  },
  {
    id: "shp-109",
    reference: "MF-2027-8840",
    carrier: "Emons Spedition GmbH",
    licensePlate: "HG-EM 1184",
    origin: "Bad Homburg Hub",
    destination: "Hanau Hafen-Terminal",
    etaTime: "07:20",
    slotWindow: "07:00 - 08:00",
    delayMinutes: 0,
    weightTons: 16.0,
    pallets: 20,
    priority: "normal",
    status: "abgefertigt",
    dockId: null,
    notes: "Frachtpapiere digital quittiert · Abfahrt 07:54 Uhr.",
    updatedAt: "2026-12-12T07:54:00.000Z",
  },
];

export interface DockAssignmentCheck {
  ok: boolean;
  reason?: "dock_not_found" | "dock_maintenance" | "dock_occupied" | "weight_exceeded";
}

export function validateDockAssignment(
  shipment: Shipment,
  targetDock: DockBay | undefined,
): DockAssignmentCheck {
  if (!targetDock) {
    return { ok: false, reason: "dock_not_found" };
  }
  if (targetDock.state === "wartung") {
    return { ok: false, reason: "dock_maintenance" };
  }
  if (
    targetDock.state === "belegt" &&
    targetDock.currentShipmentId &&
    targetDock.currentShipmentId !== shipment.id
  ) {
    return { ok: false, reason: "dock_occupied" };
  }
  if (shipment.weightTons > targetDock.maxTons) {
    return { ok: false, reason: "weight_exceeded" };
  }
  return { ok: true };
}

export function reconcileDocks(docks: DockBay[], shipments: Shipment[]): DockBay[] {
  return docks.map((dock) => {
    if (dock.state === "wartung") {
      return { ...dock, currentShipmentId: null };
    }
    const occupier = shipments.find(
      (s) => s.dockId === dock.id && s.status !== "abgefertigt" && s.status !== "geplant",
    );
    if (occupier) {
      return { ...dock, state: "belegt", currentShipmentId: occupier.id };
    }
    return { ...dock, state: "frei", currentShipmentId: null };
  });
}

export function computeFleetMetrics(docks: DockBay[], shipments: Shipment[]): FleetMetrics {
  const activeDocks = docks.filter((d) => d.state !== "wartung");
  const occupiedCount = docks.filter((d) => d.state === "belegt").length;
  return {
    total: shipments.length,
    atDock: shipments.filter((s) => s.status === "an_rampe").length,
    inYard: shipments.filter((s) => s.status === "im_hof").length,
    delayed: shipments.filter((s) => s.status === "verspaetet").length,
    completed: shipments.filter((s) => s.status === "abgefertigt").length,
    dockUtilizationPct:
      activeDocks.length === 0 ? 0 : Math.round((occupiedCount / activeDocks.length) * 100),
  };
}

export function filterAndSortShipments(
  shipments: Shipment[],
  opts: {
    statusFilter: ShipmentStatus | "alle";
    priorityFilter: CargoPriority | "alle";
    searchQuery: string;
    exceptionFirst: boolean;
  },
): Shipment[] {
  const q = opts.searchQuery.trim().toLowerCase();
  const list = shipments.filter((s) => {
    if (opts.statusFilter !== "alle" && s.status !== opts.statusFilter) return false;
    if (opts.priorityFilter !== "alle" && s.priority !== opts.priorityFilter) return false;
    if (!q) return true;
    return (
      s.reference.toLowerCase().includes(q) ||
      s.carrier.toLowerCase().includes(q) ||
      s.licensePlate.toLowerCase().includes(q) ||
      s.origin.toLowerCase().includes(q) ||
      s.destination.toLowerCase().includes(q)
    );
  });

  const priorityRank: Record<ShipmentStatus, number> = {
    verspaetet: 0,
    im_hof: 1,
    an_rampe: 2,
    geplant: 3,
    abgefertigt: 4,
  };

  return [...list].sort((a, b) => {
    if (opts.exceptionFirst) {
      const rankDiff = priorityRank[a.status] - priorityRank[b.status];
      if (rankDiff !== 0) return rankDiff;
    }
    return a.etaTime.localeCompare(b.etaTime);
  });
}

export function findRecommendedFreeDock(shipment: Shipment, docks: DockBay[]): DockBay | null {
  const validDocks = docks.filter((d) => validateDockAssignment(shipment, d).ok);
  if (validDocks.length === 0) return null;
  if (shipment.priority === "kuehlkette") {
    const coldDock = validDocks.find((d) => d.zone === "Kühl-Sektor");
    if (coldDock) return coldDock;
  }
  return validDocks[0] ?? null;
}
