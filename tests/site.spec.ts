import { test, expect } from "playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("https://fonts.**", (route) => route.abort());
});

test("brand marks link home", async ({ page }) => {
  await page.goto("/");
  for (const region of ["header", "footer"]) {
    const mark = page.locator(region + ' a[href="/"] img[alt="Shaheb Bazaar"]');
    await expect(mark).toHaveAttribute("src", /shaheb-bazaar_mark.*svg/);
    await expect
      .poll(() => mark.evaluate((el) => (el as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
  }
});
test("navigation lists only three destinations", async ({ page }) => {
  await page.goto("/");
  expect(await page.locator("header nav a").allTextContents()).toEqual([
    "About",
    "Products",
    "Contact",
  ]);
  await expect(page.locator("header a")).toHaveCount(4);
  await expect(page.getByText("Products", { exact: true })).toHaveAttribute("href", "/products");
});
test("contact lands on the home section", async ({ page }) => {
  await page.goto("/");
  const link = page.locator("header").getByText("Contact");
  await expect(link).toHaveAttribute("href", "/#contact");
  await link.click();
  await expect(page.locator("#contact")).toBeInViewport();
  await page.goto("/contact");
  await expect(page).toHaveURL(/\/#contact$/);
  await expect(page.locator("#contact")).toBeInViewport();
});
test("quote validates and confirms", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Request a Quote" }).click();
  const dialog = page.getByRole("dialog");
  const submit = dialog.getByText("Send request");
  await submit.click();
  await expect(dialog.locator(":invalid").first()).toBeVisible();
  await dialog.getByLabel("Name", { exact: true }).fill("Sample");
  await dialog.getByLabel("Company Name").fill("Example");
  await dialog.getByLabel("Description").fill("Copper");
  await dialog.getByLabel("Email").fill("invalid");
  await submit.click();
  await expect(dialog).toBeVisible();
  await dialog.getByLabel("Email").fill("test@example.org");
  await submit.click();
  await expect(dialog).toBeHidden();
  await expect(page.getByText("Quote request sent")).toBeVisible();
});
test("catalog filters and reveals specifications", async ({ page }) => {
  await page.goto("/products");
  const cards = page.getByRole("article");
  await expect(cards).toHaveCount(6);
  await page.getByLabel("Glass", { exact: true }).check();
  await expect(cards).toHaveCount(2);
  const card = cards.first();
  await expect(card).toContainText("Türkiye");
  await expect(card).toContainText("ISO 9001");
  await card.hover();
  const specs = card.getByRole("region");
  await expect
    .poll(async () =>
      Math.round(
        (await specs.boundingBox())!.y -
          (await card.boundingBox())!.y -
          0.3 * (await card.boundingBox())!.height,
      ),
    )
    .toBe(0);
  await card.getByRole("button", { name: "Request a Quote" }).click();
  await expect(page.getByLabel("Description")).toHaveValue("Soda Ash Dense");
});
test.describe("touch", () => {
  test.use({ hasTouch: true });
  for (const width of [360, 768])
    test("touch catalog " + width, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/products");
      await expect(page.getByLabel("Glass", { exact: true })).toBeHidden();
      await page.getByRole("button", { name: "Filters" }).tap();
      await page.getByLabel("Glass", { exact: true }).check();
      const card = page.getByRole("article").first();
      await card.getByText("Specifications", { exact: true }).tap();
      await expect(card.getByRole("region")).toBeInViewport();
      await card.getByRole("button", { name: "Close specifications" }).tap();
      await expect(card.getByRole("region")).not.toBeInViewport();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    });
});
test("mega menu previews categories on desktop only", async ({ page }) => {
  await page.goto("/");
  const products = page.getByRole("link", { name: "Products", exact: true });
  await products.hover();
  const menu = page.getByRole("region", { name: "Product categories" });
  await expect(menu).toBeVisible();
  expect((await menu.boundingBox())!.height).toBeCloseTo(504, 0);
  expect((await menu.boundingBox())!.width).toBe(1280);
  await menu.getByText("Glass").hover();
  await expect(menu.getByText("Dolomite")).toBeVisible();
  await menu.getByText("See All Products").click();
  await expect(page).toHaveURL(/\/products$/);
  await page.setViewportSize({ width: 900, height: 720 });
  await products.hover();
  await expect(menu).toBeHidden();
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
    await page.locator("header").getByText("Contact").click();
    await expect(page.locator("#contact")).toBeInViewport();
  }
});
