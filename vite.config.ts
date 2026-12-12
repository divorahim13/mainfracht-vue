import type { IncomingMessage, ServerResponse } from "node:http";
import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig, type Plugin } from "vite";
import {
  handleCreateShipment,
  handleDeleteShipment,
  handleHealth,
  handleListDocks,
  handleListShipments,
  handleOpenApi,
  handleToggleDockMaintenance,
  handleUpdateShipment,
  resetYardStore,
  type ApiResult,
} from "./src/server/handlers";

function readJsonBody(req: IncomingMessage): Promise<unknown> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on("data", (chunk: Buffer) => chunks.push(chunk));
    req.on("end", () => {
      if (chunks.length === 0) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf-8")));
      } catch {
        reject(new Error("invalid_json"));
      }
    });
    req.on("error", reject);
  });
}

function writeJson(res: ServerResponse, result: ApiResult): void {
  res.statusCode = result.status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(result.body));
}

async function dispatchApiMiddleware(
  req: IncomingMessage,
  res: ServerResponse,
  next: () => void,
): Promise<void> {
  if (!req.url || !req.url.startsWith("/api/")) {
    next();
    return;
  }

  const parsedUrl = new URL(req.url, "http://localhost");
  const path = parsedUrl.pathname;
  const method = (req.method ?? "GET").toUpperCase();

  try {
    if (path === "/api/health" && method === "GET") {
      writeJson(res, handleHealth());
      return;
    }
    if (path === "/api/openapi" && method === "GET") {
      writeJson(res, handleOpenApi());
      return;
    }
    if (path === "/api/docks" && method === "GET") {
      writeJson(res, handleListDocks());
      return;
    }
    const dockMatch = path.match(/^\/api\/docks\/([^/]+)$/);
    if (dockMatch && method === "PATCH") {
      const dockId = decodeURIComponent(dockMatch[1]);
      const body = (await readJsonBody(req)) as { maintenance?: unknown };
      const maintFlag = typeof body?.maintenance === "boolean" ? body.maintenance : undefined;
      writeJson(res, handleToggleDockMaintenance(dockId, maintFlag));
      return;
    }
    if (path === "/api/reset" && method === "POST") {
      writeJson(res, resetYardStore());
      return;
    }
    if (path === "/api/shipments") {
      if (method === "GET") {
        writeJson(
          res,
          handleListShipments({
            status: parsedUrl.searchParams.get("status") ?? undefined,
            priority: parsedUrl.searchParams.get("priority") ?? undefined,
            q: parsedUrl.searchParams.get("q") ?? undefined,
            exceptionFirst: parsedUrl.searchParams.get("exceptionFirst") ?? undefined,
          }),
        );
        return;
      }
      if (method === "POST") {
        const body = await readJsonBody(req);
        writeJson(res, handleCreateShipment(body));
        return;
      }
    }

    const shipmentMatch = path.match(/^\/api\/shipments\/([^/]+)$/);
    if (shipmentMatch) {
      const id = decodeURIComponent(shipmentMatch[1]);
      if (method === "PATCH") {
        const body = await readJsonBody(req);
        writeJson(res, handleUpdateShipment(id, body));
        return;
      }
      if (method === "DELETE") {
        writeJson(res, handleDeleteShipment(id));
        return;
      }
    }

    writeJson(res, { status: 404, body: { error: "route_not_found", path } });
  } catch {
    writeJson(res, { status: 400, body: { error: "invalid_json_body" } });
  }
}

function mainfrachtApiPlugin(): Plugin {
  return {
    name: "mainfracht-local-api",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        void dispatchApiMiddleware(req, res, next);
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        void dispatchApiMiddleware(req, res, next);
      });
    },
  };
}

export default defineConfig({
  plugins: [vue(), tailwindcss(), mainfrachtApiPlugin()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
