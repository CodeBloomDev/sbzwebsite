import { test, expect } from "./fixtures";

test("Products stays open across the header and closes at the sides and bottom", async ({
  page,
}) => {
  await page.goto("/");
  const trigger = page.getByRole("link", { name: "Products", exact: true });
  const menu = page.getByRole("region", { name: "Product categories" });
  await trigger.hover();
  const { x, y, width, height } = (await menu.boundingBox())!;
  await page.mouse.move(x + 100, y - 10, { steps: 10 });
  await expect(menu).toBeVisible();
  const glass = menu.getByRole("button", { name: "Glass" });
  await glass.hover();
  await page.mouse.move(x + width / 2, y - 20);
  await expect(glass).toHaveAttribute("aria-pressed", "true");
  await menu.getByRole("article").first().hover();
  await expect(glass).toHaveAttribute("aria-pressed", "true");
  await page.mouse.move(x + width / 2, y + height + 5);
  await expect(menu).toBeHidden();
  for (const side of [x - 5, x + width + 5]) {
    await trigger.hover();
    await menu.getByRole("article").first().hover();
    await page.mouse.move(side, y + 100);
    await expect(menu).toBeHidden();
  }
});

test("mega menu previews categories on desktop only", async ({ page }) => {
  await page.goto("/");
  const products = page.getByRole("link", { name: "Products", exact: true });
  await products.hover();
  const menu = page.getByRole("region", { name: "Product categories" });
  await expect(menu).toBeVisible();
  await expect(menu.getByText("See All Products")).toHaveCount(0);
  await expect(menu.getByRole("heading", { name: "Categories" })).toBeVisible();
  const categories = menu.getByRole("group", { name: "Categories" });
  await expect(categories.getByRole("button")).toHaveCount(3);
  await expect(categories.getByText("All Products")).toHaveCount(0);
  expect((await menu.boundingBox())!.width).toBe(1280);
  const previews = menu.getByRole("article");
  for (const [category, name] of [
    ["All Products", "Copper Cathodes"],
    ["LME Metals", "Copper Rods"],
    ["Pulp & Paper", "Softwood Pulp"],
    ["Glass", "Dolomite"],
  ]) {
    await menu.getByRole("button", { name: category, exact: true }).hover();
    await expect(previews).toHaveCount(3);
    await expect(menu.getByRole("heading", { name, level: 2 })).toHaveCount(1);
    const more = menu.getByRole("link", { name: "Show more" });
    const [first, second, third, last] = await Promise.all(
      [previews.nth(0), previews.nth(1), previews.nth(2), more].map((tile) => tile.boundingBox()),
    );
    expect(first!.y).toBe(second!.y);
    expect(first!.x).toBe(third!.x);
    expect(last!.x).toBe(second!.x);
    expect(last!.y).toBe(third!.y);
    expect(last!.x).toBeGreaterThan(third!.x);
    expect(last!.y).toBeGreaterThan(second!.y);
    for (const card of await previews.all()) {
      await expect(card).toBeInViewport({ ratio: 1 });
      await expect(card.getByText(/Certification/).first()).toBeInViewport({ ratio: 1 });
    }
  }
  await previews.first().hover();
  await expect(previews.first().getByRole("region")).toBeInViewport({ ratio: 1 });

  const panel = previews.first().getByRole("region");
  await expect(panel.locator("dt").first()).toHaveText("Origin");
  await expect(panel.locator("dd").first()).toHaveText("Türkiye");
  await expect(panel).toContainText("99.2% min");
  await menu.getByRole("link", { name: "Show more" }).click();
  await expect(page).toHaveURL(/\/products\?category=Glass$/);
  await expect(page.getByRole("radio", { name: "Glass" })).toBeChecked();
  await expect(page.locator("main article")).toHaveCount(3);
  await page.setViewportSize({ width: 900, height: 720 });
  await products.hover();
  await expect(menu).toBeHidden();
});

test("short desktop menu scrolls categories independently and opens a catalog card", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1024, height: 620 });
  await page.goto("/");
  await page.locator("header nav").getByText("Products").hover();
  const menu = page.getByRole("region", { name: "Product categories" });
  const cards = menu.getByRole("article");
  await expect(cards).toHaveCount(3);
  for (const card of await cards.all()) {
    await expect(card).toBeInViewport({ ratio: 1 });
    await expect(card.getByText(/Certification/).first()).toBeInViewport({ ratio: 1 });
    const image = (await card.locator("img").boundingBox())!;
    const title = (await card.locator("h2").boundingBox())!;
    expect(title.y).toBeGreaterThan(image.y + image.height);
  }
  await page.setViewportSize({ width: 1024, height: 440 });
  const sidebar = menu.getByRole("group", { name: "Categories" });
  await sidebar.getByText("Glass").scrollIntoViewIfNeeded();
  await expect(sidebar.getByText("Glass")).toBeInViewport({ ratio: 1 });
  await sidebar.getByRole("button", { name: "Glass" }).hover();
  await menu.getByRole("link", { name: "View Dolomite" }).click();
  await expect(page).toHaveURL(/\/products#dolomite$/);
  await expect(menu).toBeHidden();
  await expect(page.locator("main #dolomite")).toBeInViewport();
});
