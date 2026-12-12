import { expect, test } from "@playwright/test";

const ARTIFACT_DIR =
  "C:/Users/MAS DIVO/.gemini/antigravity/brain/b94612c1-252e-4d5e-b181-aa368d0d4f55";

test.beforeEach(async ({ page, request }) => {
  await request.post("/api/reset");
  await page.goto("/");
  await expect(page.getByTestId("dock-card-R1")).toBeVisible();
});

test("end-to-end Yard & Dispatch workflows: KPI filter, search, Auto-Tor, release dock, detail drawer, create & delete, API, terminal & i18n", async ({
  page,
}) => {
  // 1. KPI click-filter (Delayed -> All)
  await page.getByTestId("kpi-delayed").click();
  await expect(page.getByTestId("shipment-row-shp-103")).toBeVisible();
  await expect(page.getByTestId("shipment-row-shp-106")).toBeHidden();
  await page.getByTestId("kpi-delayed").click();
  await expect(page.getByTestId("shipment-row-shp-106")).toBeVisible();

  // 2. Search input filter
  await page.getByTestId("shipment-search").fill("Dachser");
  await expect(page.getByTestId("shipment-row-shp-102")).toBeVisible();
  await expect(page.getByTestId("shipment-row-shp-103")).toBeHidden();
  await page.getByTestId("shipment-search").fill("");

  // 3. Auto-assign cold-chain tour shp-107 (MF-2027-8847) to free Kühl-Sektor bay R8
  await page.getByTestId("auto-assign-shp-107").click();
  await expect(page.getByTestId("dock-card-R8")).toContainText("MF-2027-8847");

  // 4. Release Dock R1 via inline Tor räumen button
  await page.getByTestId("release-dock-R1").click();
  await expect(page.getByTestId("dock-card-R1")).toContainText("Frei");

  // 5. Create a new shipment via modal -> POST /api/shipments
  await page.getByTestId("new-shipment-btn").click();
  await expect(page.getByTestId("create-shipment-modal")).toBeVisible();
  await page.getByTestId("input-reference").fill("MF-2027-888");
  await page.getByTestId("submit-create-shipment").click();
  await expect(page.getByTestId("create-shipment-modal")).toBeHidden();
  await expect(page.locator("body")).toContainText("MF-2027-888");

  // 6. Edit & Complete via Detail Drawer (shp-108)
  await page.getByTestId("inspect-shp-108").click();
  await expect(page.getByTestId("shipment-detail-drawer")).toBeVisible();
  await page.getByTestId("drawer-dock-select").selectOption("R1");
  await page.getByTestId("drawer-save-btn").click();
  await expect(page.getByTestId("dock-card-R1")).toContainText("MF-2027-8848");

  // 7. Dock Zone filter (Kühl-Sektor -> R7/R8 only -> Alle)
  await page.getByTestId("dock-zone-filter").selectOption("Kühl-Sektor");
  await expect(page.getByTestId("dock-card-R8")).toBeVisible();
  await expect(page.getByTestId("dock-card-R1")).toBeHidden();
  await page.getByTestId("dock-zone-filter").selectOption("alle");

  // 8. Sidebar & Ergonomy mode toggle to Rampen-Terminal Touch (wait for CSS transition)
  await page.getByTestId("sidebar-terminal").click();
  await expect(page.getByTestId("shipment-card-shp-101")).toBeVisible();
  await page.waitForTimeout(250);
  await page.screenshot({ path: `${ARTIFACT_DIR}/mf_vue_v3_terminal_1280.png` });
  await page.getByTestId("mode-dispatcher").click();

  // 9. REST API & QA inspector drawer (Health + OpenAPI 3.1)
  await page.getByTestId("open-api-drawer").click();
  await expect(page.getByTestId("api-qa-drawer")).toBeVisible();
  await page.getByTestId("run-healthcheck-btn").click();
  await expect(page.getByTestId("health-json-preview")).toContainText('"ok": true');
  await page.getByTestId("fetch-openapi-btn").click();
  await expect(page.getByTestId("api-qa-drawer")).toContainText('"openapi": "3.1.0"');
  await page.getByTestId("close-api-drawer").click();

  // 10. Language switching DE -> EN -> ID -> DE + Reset Demo
  await page.getByTestId("lang-en").click();
  await expect(page.locator("h1")).toContainText("Real-Time Truck Arrival");
  await page.getByTestId("lang-id").click();
  await expect(page.locator("h1")).toContainText("Disposisi Truk");
  await page.getByTestId("lang-de").click();
  await expect(page.locator("h1")).toContainText("Echtzeit-Disposition");
  await page.getByTestId("reset-demo-btn").click();
  await expect(page.getByTestId("dock-card-R1")).toContainText("MF-2027-8841");
});

test("zero horizontal overflow across 1920, 1440, 1280, 768, and 390 viewports + capture QA screenshots", async ({
  page,
}) => {
  const viewports = [
    { name: "desktop_fhd", width: 1920, height: 1080 },
    { name: "desktop_wide", width: 1440, height: 900 },
    { name: "desktop", width: 1280, height: 820 },
    { name: "tablet", width: 768, height: 1024 },
    { name: "mobile", width: 390, height: 844 },
  ];

  for (const vp of viewports) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.waitForTimeout(150);
    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasHorizontalOverflow, `Horizontal overflow detected at ${vp.width}px`).toBe(false);
    if (vp.width >= 1280) {
      await page.screenshot({
        path: `${ARTIFACT_DIR}/mf_vue_v3_above_fold_${vp.width}.png`,
        fullPage: false,
      });
    } else {
      await page.screenshot({
        path: `${ARTIFACT_DIR}/mf_vue_v3_${vp.name}_${vp.width}.png`,
        fullPage: true,
      });
    }
  }
});

test("legal routes Impressum & Datenschutz render cleanly", async ({ page }) => {
  await page.goto("/impressum");
  await expect(page.locator("h1")).toContainText("Impressum");
  await expect(page.locator("body")).toContainText("divo732@gmail.com");

  await page.goto("/datenschutz");
  await expect(page.locator("h1")).toContainText("Datenschutz");
});
