import type { VercelRequest, VercelResponse } from "@vercel/node";
import type { ApiResult } from "../src/server/handlers.js";

/** Shared Vercel Node response emitter with consistent JSON & CORS headers. */
export function sendApiResult(res: VercelResponse, result: ApiResult): void {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PATCH,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.status(result.status).json(result.body);
}

/** Handle preflight requests uniformly across API routes. */
export function handleOptions(req: VercelRequest, res: VercelResponse): boolean {
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,PATCH,DELETE,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.status(204).end();
    return true;
  }
  return false;
}
