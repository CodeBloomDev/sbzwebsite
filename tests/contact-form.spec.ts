import { test, expect } from "./fixtures";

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

test("closing a card's popup returns focus to its button", async ({ page }) => {
  await page.goto("/products");
  const card = page.locator("main article").first();
  await card.hover();
  const quote = card.getByRole("button", { name: "Request a Quote" });
  await quote.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.mouse.move(2, 2);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(quote).toBeFocused();
});
