import { test, expect } from "./fixtures";

test("About presents the network and company profile without repeating the quote", async ({
  page,
}) => {
  const quote = "We transform geographical distance into strategic advantage.";
  await page.goto("/");
  await expect(page.locator("#about").getByText(quote)).toBeVisible();
  await page.goto("/about");
  await expect(page.locator("h1 em")).toHaveCSS("font-style", "italic");
  await expect(page.getByText(quote)).toHaveCount(1);
  await expect(page.locator("h1 + p")).toContainText(quote);
  const network = page.getByRole("region", { name: "Our Network" });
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

test("About map is north-up and keeps its labels apart", async ({ page }) => {
  await page.goto("/about");
  for (const width of [1440, 1024, 768, 640, 390, 320]) {
    await page.setViewportSize({ width, height: 800 });
    const boxes = await page
      .getByRole("region", { name: "Our Network" })
      .locator("li span, h2")
      .evaluateAll((nodes) =>
        nodes.map((node) => {
          const text = document.createRange();
          text.selectNodeContents(node);
          return { name: node.textContent!, ...text.getBoundingClientRect().toJSON() };
        }),
      );
    expect(boxes).toHaveLength(9);
    boxes.forEach((a, i) => {
      expect(a.left, `${a.name} at ${width}px`).toBeGreaterThanOrEqual(0);
      expect(a.right, `${a.name} at ${width}px`).toBeLessThanOrEqual(width);
      for (const b of boxes.slice(i + 1)) {
        const apart =
          a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top;
        expect(apart, `${a.name} and ${b.name} overlap at ${width}px`).toBe(true);
      }
    });
    const at = Object.fromEntries(boxes.map((box) => [box.name, box]));
    expect(at["North America"].left).toBeLessThan(at.Europe.left);
    expect(at.Europe.left).toBeLessThan(at["Far East"].left);
    expect(at.Europe.top).toBeLessThan(at.MENA.top);
    expect(at.MENA.top).toBeLessThan(at.Africa.top);
  }
});
