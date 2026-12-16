import { defineConfig } from "playwright/test";
import { existsSync } from "node:fs";

const brave = "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser";
const baseURL = "http://localhost:3000";
export default defineConfig({
  testDir: "tests",
  outputDir: "node_modules/.cache/public-tests",
  use: {
    baseURL,
    launchOptions: {
      executablePath: process.env.CHROMIUM_PATH || (existsSync(brave) ? brave : undefined),
    },
  },
  webServer: {
    command: "npm run dev -- --hostname localhost --port 3000",
    url: baseURL,
    reuseExistingServer: true,
  },
});
