export type Lang = "de" | "en" | "id";

export type ErgonomyMode = "dispatcher" | "terminal";

export type ShipmentStatus =
  | "geplant"
  | "im_hof"
  | "an_rampe"
  | "verspaetet"
  | "abgefertigt";

export type CargoPriority = "normal" | "express" | "kuehlkette";

export type DockState = "frei" | "belegt" | "wartung";

export interface DockBay {
  id: string; // R1..R8
  code: string;
  zone: "Nord" | "Süd" | "Kühl-Sektor";
  maxTons: number;
  state: DockState;
  currentShipmentId: string | null;
}

export interface Shipment {
  id: string;
  reference: string;
  carrier: string;
  licensePlate: string;
  origin: string;
  destination: string;
  etaTime: string; // HH:mm
  slotWindow: string; // e.g. 08:30 - 09:30
  delayMinutes: number;
  weightTons: number;
  pallets: number;
  priority: CargoPriority;
  status: ShipmentStatus;
  dockId: string | null;
  notes: string;
  updatedAt: string;
}

export interface CreateShipmentInput {
  reference: string;
  carrier: string;
  licensePlate: string;
  origin: string;
  destination: string;
  etaTime: string;
  slotWindow: string;
  weightTons: number;
  pallets: number;
  priority: CargoPriority;
  status?: ShipmentStatus;
  dockId?: string | null;
  notes?: string;
}

export interface UpdateShipmentInput {
  status?: ShipmentStatus;
  dockId?: string | null;
  delayMinutes?: number;
  etaTime?: string;
  slotWindow?: string;
  notes?: string;
}

export interface ApiAuditEntry {
  id: string;
  timestamp: string;
  method: "GET" | "POST" | "PATCH" | "DELETE";
  path: string;
  status: number;
  latencyMs: number;
  summary: string;
}

export interface FleetMetrics {
  total: number;
  atDock: number;
  inYard: number;
  delayed: number;
  completed: number;
  dockUtilizationPct: number;
}
