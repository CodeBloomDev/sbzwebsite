import { test, expect } from "./fixtures";

test("About presents the network and company profile without repeating the quote", async ({
  page,
}) => {
  const quote = "We transform geographical distance into strategic advantage.";
  await page.goto("/about");
  await expect(page.locator("h1 em")).toHaveCSS("font-style", "italic");
  await expect(page.getByText(quote)).toHaveCount(1);
  await expect(page.locator("h1 + p")).toContainText(quote);
  const network = page.locator("#top").getByRole("list", { name: "Our Network" });
  await expect(network.getByRole("img", { name: "Shaheb Bazaar" })).toBeVisible();
  for (const location of [
    "North America",
    "Europe",
    "MENA",
    "Far East",
    "Indian Subcontinent",
    "Central Asia",
    "Africa",
    "Dubai",
  ]) {
    await expect(network.getByText(location, { exact: true })).toBeVisible();
  }
  const profile = page.getByRole("region", { name: "Company at a Glance" });
  await expect(profile.locator("h4")).toHaveText([
    "Industrial Machinery & Equipment",
    "Raw Materials",
  ]);
  await expect(profile.locator("dd")).toHaveText([
    "Shaheb Bazaar L.L.C-FZ",
    "Trading Firm",
    "English",
    /The Meydan Hotel.*Dubai 238784, United Arab Emirates/s,
  ]);
});

test("the stamp stays at least 95% inside its cell", async ({ page }) => {
  await page.goto("/about");
  const stamp = page.getByRole("region", { name: "Company at a Glance" }).locator("svg");
  for (const width of [1440, 1280, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 800 });
    const overhang = await stamp.evaluate((svg) => {
      const cell = svg.parentElement!.getBoundingClientRect();
      const box = svg.getBoundingClientRect();
      // The box grows when rotated, so measure the outer ring: 97.5 of 200 units from the center.
      const radius = svg.clientWidth * 0.4875;
      const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
      const over = [cell.left - x, x - cell.right, cell.top - y, y - cell.bottom];
      return (Math.max(...over) + radius) / (radius * 2);
    });
    expect(overhang, `at ${width}px`).toBeLessThanOrEqual(0.05);
  }
});

test("About closes with links to the products and the contact form", async ({ page }) => {
  await page.goto("/about");
  const cta = page.locator("section#contact");
  await cta.getByRole("button", { name: "Start a conversation" }).click();
  await expect(page.getByRole("dialog", { name: "Start a conversation" })).toBeVisible();
  await page.keyboard.press("Escape");
  await cta.getByRole("link", { name: "See all products" }).click();
  await expect(page).toHaveURL(/\/products$/);
});

test("the hero map takes the right 70% and the title the gap beside it", async ({ page }) => {
  await page.goto("/about");
  for (const width of [768, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    const map = (await page.locator("#top > div").last().boundingBox())!;
    expect(map.width / width).toBeCloseTo(0.7, 2);
    expect(map.x + map.width).toBeCloseTo(width, 0);
    const title = (await page.locator("#top h1").boundingBox())!;
    expect(title.x + title.width, `title at ${width}px`).toBeLessThanOrEqual(map.x + width * 0.01);
  }
});
