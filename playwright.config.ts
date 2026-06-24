import { defineConfig } from "@playwright/test";

export default defineConfig({
  timeout: 60000,
  workers: 1,
  fullyParallel: false,

  reporter: [["html", { open: "never" }], ["list"]],

  use: {
    baseURL: "https://opensource-demo.orangehrmlive.com",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
  },

  projects: [
    {
      name: "Google Chrome",
      use: {
        channel: "chrome",
      },
    },
  ],
});
