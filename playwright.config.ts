import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:3004";
export default defineConfig({
  testDir: "./tests/e2e",
  use: {
    baseURL,
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: {
    env: {
      FF_DEMO: "true",
      FF_SESSION_SECRET: "playwright-demo-only-test-key-1234567890",
    },
    command: "npm start -w @ff/cashier",
    url: baseURL + "/pos",
    timeout: 60000,
  },
});
