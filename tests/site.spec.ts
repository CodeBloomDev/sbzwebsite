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
test("header links open the about and contact pages", async ({ page }) => {
  for (const name of ["About", "Contact"]) {
    await page.goto("/");
    await page.locator("header").getByRole("link", { name, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`/${name.toLowerCase()}$`));
    await expect(page.getByRole("heading", { level: 1, name, exact: true })).toBeVisible();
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
test("quote validates and confirms", async ({ page }) => {
  await page.goto("/");
  await page.locator("header").getByRole("button", { name: "Request a Quote" }).click();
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
  await expect(page.getByText("Request sent")).toBeVisible();
});
test("start a conversation opens the contact form under its own name", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start a conversation" }).click();
  const dialog = page.getByRole("dialog", { name: "Start a conversation" });
  await expect(dialog.getByRole("heading", { name: "Start a conversation" })).toBeVisible();
  await expect(dialog.getByLabel("Email")).toBeVisible();
});
test("home shows the first three catalog cards and links to the rest", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("section#products");
  const cards = section.getByRole("article");
  await expect(cards.locator("h2")).toHaveText([
    "Copper Cathodes",
    "Aluminum Ingots",
    "Hardwood Pulp",
  ]);
  await cards.first().hover();
  await expect(cards.first().getByRole("region")).toBeInViewport();
  await section.getByRole("link", { name: "Show more" }).click();
  await expect(page).toHaveURL(/\/products$/);
});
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
      await expect(card.getByText("Specifications", { exact: true })).toHaveCount(0);
      await card.getByRole("button", { name: "Show specifications for Soda Ash Dense" }).tap();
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
    expect(
      new Set(
        await previews.evaluateAll((cards) => cards.map((c) => c.getBoundingClientRect().top)),
      ).size,
    ).toBe(1);
    await expect(previews.first()).toContainText("Certification");
  }
  await previews.first().hover();
  await expect(previews.first().getByRole("region")).toBeInViewport();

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
test("short desktop menu scrolls categories independently and opens a catalog card", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1024, height: 620 });
  await page.goto("/");
  await page.locator("header nav").getByText("Products").hover();
  const menu = page.getByRole("region", { name: "Product categories" });
  for (const card of await menu.getByRole("article").all())
    await expect(card).toBeInViewport({ ratio: 1 });
  await page.setViewportSize({ width: 1024, height: 440 });
  const sidebar = menu.getByRole("group", { name: "Categories" });
  await sidebar.getByText("See All Products").scrollIntoViewIfNeeded();
  expect(await sidebar.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
  await sidebar.getByRole("button", { name: "Glass" }).hover();
  await menu.getByRole("link", { name: "View Dolomite" }).click();
  await expect(page).toHaveURL(/products.*#dolomite$/);
  await expect(menu).toBeHidden();
  await expect(page.locator("main #dolomite")).toBeInViewport();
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
