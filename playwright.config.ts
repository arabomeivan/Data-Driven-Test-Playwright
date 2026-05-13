import { defineConfig, devices } from "@playwright/test";
import * as dotenv from "dotenv";

dotenv.config();

const isSauce = process.env.SAUCE_LABS === "true";

const sauceConnectOptions = isSauce
  ? {
      connectOptions: {
        wsEndpoint: `wss://ondemand.eu-central-1.saucelabs.com/playwright/${process.env.SAUCE_USERNAME}:${process.env.SAUCE_ACCESS_KEY}`,
      },
    }
  : {};

export default defineConfig({
  testDir: "./tests",
  timeout: 60_000,
  expect: { timeout: 10_000 },
  retries: isSauce ? 2 : 0,
  reporter: [
    ["list"],
    ["allure-playwright"],
    ["json", { outputFile: "reports/playwright-report.json" }],
  ],
  use: {
    baseURL: "https://www.saucedemo.com",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "retain-on-failure",
    headless: true,
    ...sauceConnectOptions,
  },
  projects: isSauce
    ? [
        {
          name: "sauce-chrome",
          use: {
            ...devices["Desktop Chrome"],
            launchOptions: {
              args: [
                `--sauce-username=${process.env.SAUCE_USERNAME}`,
                `--sauce-access-key=${process.env.SAUCE_ACCESS_KEY}`,
                "--sauce-tunnel-name=my-tunnel",
              ],
            },
          },
        },
        {
          name: "sauce-firefox",
          use: { ...devices["Desktop Firefox"] },
        },
        {
          name: "sauce-safari",
          use: { ...devices["Desktop Safari"] },
        },
      ]
    : [
        { name: "chromium", use: { ...devices["Desktop Chrome"] } },
        { name: "firefox", use: { ...devices["Desktop Firefox"] } },
      ],
});
