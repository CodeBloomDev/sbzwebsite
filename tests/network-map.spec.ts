import { test, expect } from "./fixtures";

// The texts that must not overlap: the map's eight labels and the text beside or on the map.
for (const [path, texts, count] of [
  ["/", "#reach li span, #reach h2", 9],
  ["/about", "#top li span, #top h1, #top p", 10],
] as const)
  test(`map on ${path} is north-up and keeps its labels apart`, async ({ page }) => {
    await page.goto(path);
    for (const width of [1440, 1280, 1024, 768, 640, 390, 320]) {
      await page.setViewportSize({ width, height: 800 });
      const boxes = await page.locator(texts).evaluateAll((nodes) =>
        nodes.map((node) => {
          const text = document.createRange();
          text.selectNodeContents(node);
          return { name: node.textContent!, ...text.getBoundingClientRect().toJSON() };
        }),
      );
      expect(boxes).toHaveLength(count);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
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
