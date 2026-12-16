import { test, expect } from "./fixtures";

test("filters combine search, origin and category and reset", async ({ page }) => {
  await page.goto("/products");
  await page.getByRole("searchbox").fill("ash");
  const cards = page.getByRole("article");
  await expect(cards).toHaveCount(2);
  await page.getByLabel("Glass", { exact: true }).check();
  await page.getByRole("combobox", { name: "Origin" }).click();
  await page.getByRole("option", { name: "Türkiye" }).click();
  await expect(cards).toHaveCount(1);
  await page.getByLabel("LME Metals", { exact: true }).check();
  await expect(page.getByText("No products match these filters.")).toBeVisible();
  await page.getByRole("button", { name: "Reset filters" }).click();
  await expect(cards).toHaveCount(9);
});

test("Show more switches catalog categories and clears the filter for All Products", async ({
  page,
}) => {
  await page.goto("/products");
  const menu = page.getByRole("region", { name: "Product categories" });
  for (const category of ["LME Metals", "Pulp & Paper", "All Products"]) {
    await page.getByRole("link", { name: "Products", exact: true }).hover();
    await menu.getByRole("button", { name: category }).hover();
    await menu.getByRole("link", { name: "Show more" }).click();
    const all = category === "All Products";
    await expect(page.getByRole("radio", { name: all ? "All" : category })).toBeChecked();
    const cards = page.locator("main article");
    await expect(cards).toHaveCount(all ? 9 : 3);
    if (!all) await expect(cards.filter({ hasText: category })).toHaveCount(3);
  }
  await expect(page).toHaveURL(/\/products$/);
});

test("origin supports keyboard selection and restoring all origins", async ({ page }) => {
  await page.goto("/products");
  const trigger = page.getByRole("combobox", { name: "Origin" });
  await trigger.press("Enter");
  await expect(page.getByRole("listbox")).toBeVisible();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("option", { name: "Brazil" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(trigger).toHaveText("Brazil");
  await expect(page.getByRole("article")).toHaveCount(1);
  await trigger.click();
  await page.getByRole("option", { name: "All origins" }).click();
  await expect(page.getByRole("article")).toHaveCount(9);
});

test.describe("mobile origin", () => {
  test.use({ hasTouch: true, viewport: { width: 360, height: 740 } });
  test("tap selects an origin", async ({ page }) => {
    await page.goto("/products");
    await page.getByRole("button", { name: "Filters" }).tap();
    const trigger = page.getByRole("combobox", { name: "Origin" });
    await trigger.tap();
    await page.getByRole("option", { name: "UAE" }).tap();
    await expect(trigger).toHaveText("UAE");
    await expect(page.getByRole("article")).toHaveCount(2);
  });
});
