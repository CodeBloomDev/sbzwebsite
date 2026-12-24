import { test, expect } from "./fixtures";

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

test("hero buttons lead to About, the products and the contact section", async ({ page }) => {
  await page.goto("/");
  const buttons = page.locator("#top a");
  await expect(buttons).toHaveText(["About Us", "Our Products", "Talk to Us"]);
  await buttons.nth(1).click();
  await expect(page.locator("section#products")).toBeInViewport();
  await buttons.nth(2).click();
  await expect(page.locator("section#contact")).toBeInViewport();
  await buttons.nth(0).click();
  await expect(page).toHaveURL(/\/about$/);
});
