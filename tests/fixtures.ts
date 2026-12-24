import { test as base } from "playwright/test";

export { expect } from "playwright/test";

// Clicks are lost until React has attached its handlers, so every goto waits for that.
export const test = base.extend({
  page: async ({ page }, provide) => {
    const goto = page.goto.bind(page);
    page.goto = async (...args) => {
      const response = await goto(...args);
      await page.waitForFunction(() =>
        [...document.querySelectorAll("button, input, header a")].every((el) =>
          Object.keys(el).some((key) => key.startsWith("__reactProps")),
        ),
      );
      return response;
    };
    await provide(page);
  },
});
