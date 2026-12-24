import { test, expect } from "./fixtures";

test("footer appears on every public page and fits its width", async ({ page }) => {
  for (const path of ["/", "/about", "/products", "/contact"]) {
    await page.goto(path);
    const footer = page.getByRole("contentinfo");
    await expect(footer.getByRole("heading")).toHaveText(["Company", "Products", "Get in Touch"]);
    await expect(footer.getByRole("link", { name: "+971 50 308 2311" })).toHaveAttribute(
      "href",
      "tel:+971503082311",
    );
    await expect(footer).toContainText(`© ${new Date().getFullYear()} Shaheb Bazaar L.L.C-FZ.`);
    for (const width of [1280, 768, 320]) {
      await page.setViewportSize({ width, height: 800 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
  }
});

test("footer links open their page at the right place", async ({ page }) => {
  await page.goto("/products");
  const footer = page.getByRole("contentinfo");
  for (const category of ["LME Metals", "Pulp & Paper", "Glass"]) {
    await footer.getByRole("link", { name: category, exact: true }).click();
    await expect(page.getByRole("radio", { name: category })).toBeChecked();
    await expect(page.getByRole("heading", { level: 1, name: "Products" })).toBeInViewport();
  }
  await footer.getByRole("link", { name: "Machinery and Spare Parts" }).click();
  await expect(page).toHaveURL(/\/#machinery$/);
  await expect(page.locator("#machinery h2")).toBeInViewport();
  await footer.getByRole("link", { name: "About Us" }).click();
  await expect(page).toHaveURL(/\/about$/);
});
