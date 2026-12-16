import { test, expect } from "./fixtures";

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

test("header links open the about and contact pages", async ({ page }) => {
  for (const name of ["About", "Contact"]) {
    await page.goto("/");
    await page.locator("header").getByRole("link", { name, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`/${name.toLowerCase()}$`));
    const title = name === "About" ? "About Shaheb Bazaar L.L.C-FZ" : name;
    await expect(page.getByRole("heading", { level: 1, name: title, exact: true })).toBeVisible();
    for (const width of [1280, 360, 320]) {
      await page.setViewportSize({ width, height: 800 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
    await page.setViewportSize({ width: 1280, height: 720 });
  }
  await expect(page.getByRole("link", { name: /supply\.chain@shahebbz\.com/ })).toHaveAttribute(
    "href",
    "mailto:supply.chain@shahebbz.com",
  );
});

test("header centers navigation and places quote on the right", async ({ page }) => {
  await page.goto("/");
  const quote = page.locator("header").getByRole("button", { name: "Request a Quote" });
  await expect(quote).toBeVisible();
  await expect(page.locator("#top").getByRole("button", { name: "Request a Quote" })).toHaveCount(
    0,
  );
  const nav = (await page.locator("header nav").boundingBox())!;
  expect(nav.x + nav.width / 2).toBeCloseTo(640, 0);
  expect((await quote.boundingBox())!.x).toBeGreaterThan(nav.x + nav.width);
  await page.setViewportSize({ width: 320, height: 740 });
  await expect(quote).toBeInViewport({ ratio: 1 });
  await quote.click();
  await expect(page.getByRole("dialog")).toBeVisible();
});

test("public typography responds to shared font settings", async ({ page }) => {
  for (const path of ["/", "/about", "/products", "/contact"]) {
    await page.goto(path);
    await page.addStyleTag({
      content: ":root { --font-display: monospace; --font-sans: serif; }",
    });
    await expect(page.locator("body")).toHaveCSS("font-family", "serif");
    const titles = page.locator("h1, h2, h3, h4, .font-display");
    const families = await titles.evaluateAll((nodes) =>
      nodes.map((node) => getComputedStyle(node).fontFamily),
    );
    expect(new Set(families)).toEqual(new Set(["monospace"]));
  }
  await page.getByRole("link", { name: "Products", exact: true }).hover();
  const menu = page.getByRole("region", { name: "Product categories" });
  const labels = menu.locator("button, #product-categories");
  await expect(labels).toHaveCount(5);
  for (const label of await labels.all()) {
    await expect(label).toHaveCSS("font-family", "monospace");
    await expect(label).toHaveCSS("font-size", "24px");
    await expect(label).toHaveCSS("font-weight", "400");
    await expect(label).toHaveCSS("line-height", "32px");
    await expect(label).toHaveCSS("letter-spacing", "normal");
  }
  await page.addStyleTag({ content: ":root { --product-menu-font: 600 20px/28px sans-serif; }" });
  for (const label of await labels.all()) {
    await expect(label).toHaveCSS("font-family", "sans-serif");
    await expect(label).toHaveCSS("font-size", "20px");
    await expect(label).toHaveCSS("font-weight", "600");
    await expect(label).toHaveCSS("line-height", "28px");
  }
  await expect(menu.locator("article h2").first()).toHaveCSS("font-family", "monospace");
});
