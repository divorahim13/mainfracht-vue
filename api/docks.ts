import type { VercelRequest, VercelResponse } from "@vercel/node";
import { handleListDocks } from "../src/server/handlers.js";
import { handleOptions, sendApiResult } from "./_adapter.js";

export default function handler(req: VercelRequest, res: VercelResponse): void {
  if (handleOptions(req, res)) return;
  if (req.method !== "GET") {
    sendApiResult(res, { status: 405, body: { error: "method_not_allowed" } });
    return;
  }
  sendApiResult(res, handleListDocks());
}
