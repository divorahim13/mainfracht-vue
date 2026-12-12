import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "@playwright/test";

const cachedHeadless = process.env.LOCALAPPDATA
  ? path.join(
      process.env.LOCALAPPDATA,
      "ms-playwright",
      "chromium_headless_shell-1234",
      "chrome-headless-shell-win64",
      "chrome-headless-shell.exe",
    )
  : "";

export default defineConfig({
  testDir: "./e2e",
  timeout: 45_000,
  use: {
    baseURL: "http://127.0.0.1:4173",
    headless: true,
    ...(process.platform === "win32" && (!cachedHeadless || !fs.existsSync(cachedHeadless))
      ? { channel: "msedge" }
      : cachedHeadless && fs.existsSync(cachedHeadless)
        ? { launchOptions: { executablePath: cachedHeadless } }
        : {}),
  },
  webServer: {
    command: "npm run preview",
    url: "http://127.0.0.1:4173",
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
