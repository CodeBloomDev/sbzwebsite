import { test, expect } from "./fixtures";

test("header centers navigation and places quote on the right", async ({ page }) => {
  await page.goto("/");
  const quote = page.locator("header").getByRole("link", { name: "Request a Quote" });
  await expect(quote).toBeVisible();
  await expect(page.locator("#top").getByText("Request a Quote")).toHaveCount(0);
  const nav = (await page.locator("header nav").boundingBox())!;
  expect(nav.x + nav.width / 2).toBeCloseTo(640, 0);
  expect((await quote.boundingBox())!.x).toBeGreaterThan(nav.x + nav.width);
  await page.setViewportSize({ width: 320, height: 740 });
  await expect(quote).toBeInViewport({ ratio: 1 });
  await quote.click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("header marks the current page and the link being pointed at", async ({ page }) => {
  const nav = page.locator("header nav");
  const lineWidth = (name: string) =>
    nav.getByRole("link", { name, exact: true }).evaluate((el) => {
      const { scale } = getComputedStyle(el, "::after");
      return scale === "none" ? 1 : parseFloat(scale);
    });
  for (const [path, current] of [
    ["/", "Home"],
    ["/about", "About"],
    ["/products?category=Glass", "Products"],
  ]) {
    await page.goto(path);
    await expect(nav.locator('[aria-current="page"]')).toHaveText([current]);
    expect(await lineWidth(current)).toBe(1);
  }
  await page.goto("/contact");
  await expect(nav.locator("[aria-current]")).toHaveCount(0);
  for (const name of ["Home", "About", "Products"]) {
    expect(await lineWidth(name)).toBe(0);
    await nav.getByRole("link", { name, exact: true }).hover();
    await expect.poll(() => lineWidth(name)).toBe(1);
  }
  await page
    .getByRole("region", { name: "Product categories" })
    .getByRole("article")
    .first()
    .hover();
  expect(await lineWidth("Products")).toBe(1);
  await nav.getByRole("link", { name: "About" }).click();
  await expect(nav.locator('[aria-current="page"]')).toHaveText(["About"]);
});
