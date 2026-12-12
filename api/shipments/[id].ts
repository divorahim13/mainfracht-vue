import type { VercelRequest, VercelResponse } from "@vercel/node";
import { handleDeleteShipment, handleUpdateShipment } from "../../src/server/handlers.js";
import { handleOptions, sendApiResult } from "../_adapter.js";

export default function handler(req: VercelRequest, res: VercelResponse): void {
  if (handleOptions(req, res)) return;
  const id = typeof req.query.id === "string" ? req.query.id : "";

  if (!id) {
    sendApiResult(res, { status: 400, body: { error: "missing_id" } });
    return;
  }

  if (req.method === "PATCH") {
    sendApiResult(res, handleUpdateShipment(id, req.body));
    return;
  }

  if (req.method === "DELETE") {
    sendApiResult(res, handleDeleteShipment(id));
    return;
  }

  sendApiResult(res, { status: 405, body: { error: "method_not_allowed" } });
}
