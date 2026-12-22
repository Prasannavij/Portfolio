import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  // Uses the installed Google Chrome, so there is no separate browser download.
  use: { baseURL: "http://localhost:8080", channel: "chrome" },
  webServer: { command: "npm run dev", url: "http://localhost:8080", reuseExistingServer: true },
});
