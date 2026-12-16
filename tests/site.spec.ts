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
test("contact page presents an inline inquiry and office details", async ({ page }) => {
  await page.goto("/contact");
  const main = page.locator("main");
  await expect(main.getByText("Lets connect the world togather")).toBeVisible();
  await expect(main.getByText("Start a conversation")).toHaveCount(0);
  const form = main.locator("form");
  const office = main.getByRole("heading", { name: "Our office" });
  await expect(main.getByRole("heading", { name: "Let us know what you need....." })).toBeVisible();
  await expect(main.getByText(/The Meydan Hotel/)).toBeVisible();
  await expect(main.getByRole("link", { name: /Mobile/ })).toHaveAttribute(
    "href",
    "tel:+971503082311",
  );
  await form.getByRole("button", { name: "Send message" }).click();
  await expect(form.locator(":invalid")).toHaveCount(4);
  expect((await office.boundingBox())!.x).toBeGreaterThan((await form.boundingBox())!.x);
  await page.setViewportSize({ width: 320, height: 800 });
  const box = (await form.boundingBox())!;
  expect((await office.boundingBox())!.y).toBeGreaterThan(box.y + box.height);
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
