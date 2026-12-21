import { defineConfig } from "@playwright/test";
import { resolve } from "node:path";
import { randomUUID } from "node:crypto";
const port = 3240;
const url = "http://127.0.0.1:" + port;
process.env.RGS_TEST_RUN ??= randomUUID();
process.env.RGS_DATA_DIR = resolve("tmp", "qa-" + process.env.RGS_TEST_RUN);
process.env.EMPSURE_PUBLIC_JOBS_URL = "";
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
      RGS_DATA_DIR: process.env.RGS_DATA_DIR,
      EMPSURE_PUBLIC_JOBS_URL: "",
    },
  },
});
