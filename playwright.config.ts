import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:3003";
export default defineConfig({
  testDir: "./tests/e2e",
  use: {
    baseURL,
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: {
    command: "npm start -w cashier",
    url: baseURL + "/pos",
    timeout: 60000,
  },
});
