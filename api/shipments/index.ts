import type { VercelRequest, VercelResponse } from "@vercel/node";
import { handleCreateShipment, handleListShipments } from "../../src/server/handlers.js";
import { handleOptions, sendApiResult } from "../_adapter.js";

export default function handler(req: VercelRequest, res: VercelResponse): void {
  if (handleOptions(req, res)) return;

  if (req.method === "GET") {
    const q = typeof req.query.q === "string" ? req.query.q : undefined;
    const status = typeof req.query.status === "string" ? req.query.status : undefined;
    const priority = typeof req.query.priority === "string" ? req.query.priority : undefined;
    const exceptionFirst =
      typeof req.query.exceptionFirst === "string" ? req.query.exceptionFirst : undefined;
    sendApiResult(res, handleListShipments({ status, priority, q, exceptionFirst }));
    return;
  }

  if (req.method === "POST") {
    sendApiResult(res, handleCreateShipment(req.body));
    return;
  }

  sendApiResult(res, { status: 405, body: { error: "method_not_allowed" } });
}
