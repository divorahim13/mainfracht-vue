import { expect, test } from "@playwright/test";

const ARTIFACT_DIR =
  "C:/Users/MAS DIVO/.gemini/antigravity/brain/b94612c1-252e-4d5e-b181-aa368d0d4f55";

test.beforeEach(async ({ page, request }) => {
  await request.post("/api/reset");
  await page.goto("/");
  await expect(page.getByTestId("dock-card-R1")).toBeVisible();
});

test("full Yard & Dock interactions: clickable Tor R1-R8 quick-assign & maintenance, KPI clear filter, Auto-Tor, CRUD, API & i18n", async ({
  page,
}) => {
  // 1. KPI click-filter + Reset Filter chip + KPI Utilization reset
  await page.getByTestId("kpi-delayed").click();
  await expect(page.getByTestId("shipment-row-shp-103")).toBeVisible();
  await expect(page.getByTestId("shipment-row-shp-106")).toBeHidden();
  await expect(page.getByTestId("clear-filters-btn")).toBeVisible();
  await page.getByTestId("clear-filters-btn").click();
  await expect(page.getByTestId("shipment-row-shp-106")).toBeVisible();

  await page.getByTestId("kpi-inyard").click();
  await expect(page.getByTestId("shipment-row-shp-106")).toBeVisible();
  await page.getByTestId("kpi-utilization").click();
  await expect(page.getByTestId("clear-filters-btn")).toBeHidden();

  // 2. Click FREE bay Tor R2 directly -> Quick Assign Modal -> assign shp-105
  await page.getByTestId("dock-card-R2").click();
  await expect(page.getByTestId("dock-bay-modal")).toBeVisible();
  await page.getByTestId("modal-assign-shp-105").click();
  await expect(page.getByTestId("dock-bay-modal")).toBeHidden();
  await expect(page.getByTestId("dock-card-R2")).toContainText("MF-2027-8845");

  // 3. Click OCCUPIED bay Tor R1 directly -> Detail Drawer opens
  await page.getByTestId("dock-card-R1").click();
  await expect(page.getByTestId("shipment-detail-drawer")).toBeVisible();
  await expect(page.getByTestId("shipment-detail-drawer")).toContainText("MF-2027-8841");
  await page.getByTestId("close-detail-drawer").click();

  // 4. Click MAINTENANCE bay Tor R6 directly -> Toggle Maintenance off -> Free
  await page.getByTestId("dock-card-R6").click();
  await expect(page.getByTestId("dock-bay-modal")).toBeVisible();
  await page.getByTestId("toggle-maint-btn").click();
  await expect(page.getByTestId("dock-card-R6")).toContainText("Frei");

  // 5. Auto-assign cold-chain tour shp-107 (MF-2027-8847) -> Kühl-Sektor R8
  await page.getByTestId("auto-assign-shp-107").click();
  await expect(page.getByTestId("dock-card-R8")).toContainText("MF-2027-8847");

  // 6. Release Dock R1 via inline Tor räumen button
  await page.getByTestId("release-dock-R1").click();
  await expect(page.getByTestId("dock-card-R1")).toContainText("Frei");

  // 7. Create a new shipment via modal -> POST /api/shipments
  await page.getByTestId("new-shipment-btn").click();
  await expect(page.getByTestId("create-shipment-modal")).toBeVisible();
  await page.getByTestId("input-reference").fill("MF-2027-888");
  await page.getByTestId("submit-create-shipment").click();
  await expect(page.getByTestId("create-shipment-modal")).toBeHidden();
  await expect(page.locator("body")).toContainText("MF-2027-888");

  // 8. Sidebar & Ergonomy mode toggle to Rampen-Terminal Touch
  await page.getByTestId("sidebar-terminal").click();
  await expect(page.getByTestId("shipment-card-shp-101")).toBeVisible();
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
        path: `${ARTIFACT_DIR}/mf_vue_v4_above_fold_${vp.width}.png`,
        fullPage: false,
      });
    } else {
      await page.screenshot({
        path: `${ARTIFACT_DIR}/mf_vue_v4_${vp.name}_${vp.width}.png`,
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
