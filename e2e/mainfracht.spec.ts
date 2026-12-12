import { expect, test } from "@playwright/test";

const ARTIFACT_DIR =
  "C:/Users/MAS DIVO/.gemini/antigravity/brain/b94612c1-252e-4d5e-b181-aa368d0d4f55";

test.beforeEach(async ({ page, request }) => {
  await request.post("/api/reset");
  await page.goto("/");
  await expect(page.getByTestId("dock-card-R1")).toBeVisible();
});

test("full dispatch workflow: 1-click auto-assign, create arrival, ergonomy switch, REST health & languages", async ({
  page,
}) => {
  // 1. Auto-assign cold-chain tour shp-107 (MF-2027-8847) to free Kühl-Sektor bay R8
  await page.getByTestId("auto-assign-shp-107").click();
  await expect(page.getByTestId("dock-card-R8")).toContainText("MF-2027-8847");

  // 2. Create a new shipment via modal -> POST /api/shipments
  await page.getByTestId("new-shipment-btn").click();
  await expect(page.getByTestId("create-shipment-modal")).toBeVisible();
  await page.getByTestId("input-reference").fill("MF-2027-888");
  await page.getByTestId("submit-create-shipment").click();
  await expect(page.getByTestId("create-shipment-modal")).toBeHidden();
  await expect(page.locator("body")).toContainText("MF-2027-888");

  // 3. Dock Zone filter (Kühl-Sektor -> R7/R8 only -> Alle)
  await page.getByTestId("dock-zone-filter").selectOption("Kühl-Sektor");
  await expect(page.getByTestId("dock-card-R8")).toBeVisible();
  await expect(page.getByTestId("dock-card-R1")).toBeHidden();
  await page.getByTestId("dock-zone-filter").selectOption("alle");

  // 4. Sidebar & Ergonomy mode toggle to Rampen-Terminal Touch
  await page.getByTestId("sidebar-terminal").click();
  await expect(page.getByTestId("shipment-card-shp-101")).toBeVisible();
  await page.screenshot({ path: `${ARTIFACT_DIR}/mf_vue_v2_terminal_1280.png` });

  // Switch back to Disponent Classic via TopNav
  await page.getByTestId("mode-dispatcher").click();

  // 5. REST API & QA inspector drawer
  await page.getByTestId("open-api-drawer").click();
  await expect(page.getByTestId("api-qa-drawer")).toBeVisible();
  await page.getByTestId("run-healthcheck-btn").click();
  await expect(page.getByTestId("health-json-preview")).toContainText('"ok": true');
  await page.getByTestId("close-api-drawer").click();

  // 6. Language switching DE -> EN -> ID -> DE
  await page.getByTestId("lang-en").click();
  await expect(page.locator("h1")).toContainText("Real-Time Truck Arrival");
  await page.getByTestId("lang-id").click();
  await expect(page.locator("h1")).toContainText("Disposisi Truk");
  await page.getByTestId("lang-de").click();
  await expect(page.locator("h1")).toContainText("Echtzeit-Disposition");
});

test("zero horizontal overflow across 1280, 768, and 390 viewports + capture QA screenshots", async ({
  page,
}) => {
  const viewports = [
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
    await page.screenshot({
      path: `${ARTIFACT_DIR}/mf_vue_v2_${vp.name}_${vp.width}.png`,
      fullPage: true,
    });
    if (vp.width === 1280) {
      await page.screenshot({
        path: `${ARTIFACT_DIR}/mf_vue_v2_above_fold_1280.png`,
        fullPage: false,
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
