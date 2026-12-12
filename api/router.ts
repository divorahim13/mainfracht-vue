import { deflateRawSync, inflateRawSync } from "node:zlib";
import { URL } from "node:url";
import type { VercelRequest, VercelResponse } from "@vercel/node";
import type { Shipment } from "../src/domain/types.js";
import {
  exportYardState,
  handleCreateShipment,
  handleDeleteShipment,
  handleHealth,
  handleListDocks,
  handleListShipments,
  handleOpenApi,
  handleToggleDockMaintenance,
  handleUpdateShipment,
  hydrateYardState,
  resetYardStore,
  type ApiResult,
} from "../src/server/handlers.js";

const STATE_COOKIE = "mf_yard_state";

function parseCookies(header: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!header) return out;
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) out[key] = decodeURIComponent(val);
  }
  return out;
}

function tryHydrateFromCookie(req: VercelRequest): void {
  const cookies = parseCookies(req.headers.cookie);
  const raw = cookies[STATE_COOKIE];
  if (!raw) return;
  try {
    const inflated = inflateRawSync(Buffer.from(raw, "base64url")).toString("utf-8");
    const parsed = JSON.parse(inflated) as Shipment[] | { s?: Shipment[]; m?: string[] };
    hydrateYardState(parsed);
  } catch {
    // Ignore malformed cookies and keep seeded dataset.
  }
}

function serializeStateCookie(): string | null {
  try {
    const compressed = deflateRawSync(
      JSON.stringify(exportYardState()),
    ).toString("base64url");
    if (compressed.length > 3600) return null;
    return `${STATE_COOKIE}=${encodeURIComponent(compressed)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=86400`;
  } catch {
    return null;
  }
}

function emitResult(res: VercelResponse, result: ApiResult, updateCookie: boolean): void {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PATCH,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (updateCookie) {
    const cookieHeader = serializeStateCookie();
    if (cookieHeader) {
      res.setHeader("Set-Cookie", cookieHeader);
    }
  }
  res.status(result.status).json(result.body);
}

export default function handler(req: VercelRequest, res: VercelResponse): void {
  const method = (req.method ?? "GET").toUpperCase();
  if (method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,PATCH,DELETE,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.status(204).end();
    return;
  }

  const parsedUrl = new URL(req.url ?? "/api/health", "http://localhost");
  const rewriteSubpath =
    typeof req.query.__path === "string"
      ? req.query.__path
      : Array.isArray(req.query.__path)
        ? req.query.__path.join("/")
        : null;
  const path =
    parsedUrl.pathname === "/api/router" && rewriteSubpath !== null
      ? `/api/${rewriteSubpath}`
      : parsedUrl.pathname;

  if (path === "/api/reset" && method === "POST") {
    const result = resetYardStore();
    emitResult(res, result, true);
    return;
  }

  tryHydrateFromCookie(req);

  if (path === "/api/health" && method === "GET") {
    emitResult(res, handleHealth(), false);
    return;
  }

  if (path === "/api/openapi" && method === "GET") {
    emitResult(res, handleOpenApi(), false);
    return;
  }

  if (path === "/api/docks" && method === "GET") {
    emitResult(res, handleListDocks(), false);
    return;
  }

  const dockMatch = path.match(/^\/api\/docks\/([^/]+)$/);
  if (dockMatch && method === "PATCH") {
    const dockId = decodeURIComponent(dockMatch[1]);
    const maintFlag =
      req.body && typeof (req.body as { maintenance?: unknown }).maintenance === "boolean"
        ? (req.body as { maintenance: boolean }).maintenance
        : undefined;
    const result = handleToggleDockMaintenance(dockId, maintFlag);
    emitResult(res, result, result.status < 400);
    return;
  }

  if (path === "/api/shipments") {
    if (method === "GET") {
      emitResult(
        res,
        handleListShipments({
          status: typeof req.query.status === "string" ? req.query.status : undefined,
          priority: typeof req.query.priority === "string" ? req.query.priority : undefined,
          q: typeof req.query.q === "string" ? req.query.q : undefined,
          exceptionFirst:
            typeof req.query.exceptionFirst === "string" ? req.query.exceptionFirst : undefined,
        }),
        false,
      );
      return;
    }
    if (method === "POST") {
      const result = handleCreateShipment(req.body);
      emitResult(res, result, result.status < 400);
      return;
    }
  }

  const shipmentMatch = path.match(/^\/api\/shipments\/([^/]+)$/);
  if (shipmentMatch) {
    const id = decodeURIComponent(shipmentMatch[1]);
    if (method === "PATCH") {
      const result = handleUpdateShipment(id, req.body);
      emitResult(res, result, result.status < 400);
      return;
    }
    if (method === "DELETE") {
      const result = handleDeleteShipment(id);
      emitResult(res, result, result.status < 400);
      return;
    }
  }

  emitResult(res, { status: 404, body: { error: "route_not_found", path } }, false);
}
