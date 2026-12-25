import { defineConfig } from "@playwright/test";
const port = 3240;
const url = "http://127.0.0.1:" + port;
export default defineConfig({
  testDir: "./tests",
  timeout: 120000,
  workers: 1,
  reporter: "list",
  use: {
    actionTimeout: 10000,
    baseURL: url,
    browserName: "chromium",
    channel: process.env.CI ? undefined : "chrome",
    reducedMotion: "reduce",
    viewport: { width: 1366, height: 800 },
  },
  webServer: {
    command:
      "node node_modules/next/dist/bin/next start -H 127.0.0.1 -p " + port,
    url,
    reuseExistingServer: false,
    env: {
      EMPSURE_PUBLIC_JOBS_URL: "",
      EMPSURE_FEED_TOKEN: "",
      EMPSURE_INSIGHTS_FEED_TOKEN: "",
    },
  },
});
