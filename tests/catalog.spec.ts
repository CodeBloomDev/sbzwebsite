import { test, expect } from "./fixtures";

test("catalog filters and reveals specifications", async ({ page }) => {
  await page.goto("/products");
  const cards = page.getByRole("article");
  await expect(cards).toHaveCount(9);
  await page.getByLabel("Glass", { exact: true }).check();
  await expect(cards).toHaveCount(3);
  const card = cards.first();
  await expect(card).toContainText("Türkiye");
  await expect(card).toContainText("ISO 9001");
  await card.hover();
  const specs = card.getByRole("region");
  await expect(specs).toBeInViewport({ ratio: 1 });
  await expect(specs).toContainText("Glass");
  await expect(specs).toContainText("Soda Ash Dense");
  await expect(specs.locator("dt")).toHaveText([
    "Origin",
    "Certification",
    "Grade",
    "Purity",
    "Packing",
  ]);
  await expect(specs.locator("dd")).toHaveText([
    "Türkiye",
    "ISO 9001",
    "Dense",
    "99.2% min",
    "1 t bags",
  ]);
  await card.getByRole("button", { name: "Request a Quote" }).click();
  await expect(page.getByLabel("Description")).toHaveValue("Soda Ash Dense");
});

test.describe("touch", () => {
  test.use({ hasTouch: true });
  for (const width of [360, 768])
    test("touch catalog " + width, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/products");
      const panel = page.getByRole("complementary");
      await expect(panel.getByLabel("Glass", { exact: true })).toBeHidden();
      await panel.getByRole("button", { name: "Filters" }).tap();
      await panel.getByLabel("Glass", { exact: true }).check();
      const card = page.getByRole("article").first();
      await expect(card.getByText("Specifications", { exact: true })).toHaveCount(0);
      await card.getByRole("button", { name: "Show specifications for Soda Ash Dense" }).tap();
      await expect(card.getByRole("region")).toBeInViewport();
      await card.getByRole("button", { name: "Close specifications" }).tap();
      await expect(card.getByRole("region")).not.toBeInViewport();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    });
});

test("catalog navigation and images work at desktop and phone widths", async ({ page }) => {
  for (const width of [1280, 320]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/products");
    await expect
      .poll(() =>
        page
          .locator("article img")
          .evaluateAll((images) => images.every((el) => (el as HTMLImageElement).naturalWidth > 0)),
      )
      .toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await page.locator("header").getByText("Request a Quote").click();
    await expect(page.locator("#contact")).toBeInViewport();
  }
});

test("card specifications open and dismiss with the keyboard", async ({ page }) => {
  await page.goto("/products");
  const card = page.locator("main article").first();
  const trigger = card.getByRole("button", { name: /specifications/i });
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
});
