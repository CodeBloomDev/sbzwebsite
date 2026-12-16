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

test("contact page presents an inline inquiry and office details", async ({ page }) => {
  await page.goto("/contact");
  const main = page.locator("main");
  await expect(main.getByText("Let's connect the world together")).toBeVisible();
  await expect(main.getByText("Start a conversation")).toHaveCount(0);
  const form = main.locator("form");
  const office = main.getByRole("heading", { name: "Our office" });
  await expect(main.getByRole("heading", { name: "Let us know what you need" })).toBeVisible();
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
