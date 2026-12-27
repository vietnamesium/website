import { defineConfig } from "@playwright/test";

const baseURL = process.env.SITE_URL || "http://127.0.0.1:4322";
export default defineConfig({
  reporter: "list",
  use: { baseURL, channel: process.env.PLAYWRIGHT_CHANNEL },
  webServer: process.env.SITE_URL
    ? undefined
    : {
        command: "pnpm preview --host 127.0.0.1 --port 4322 --ignore-lock",
        cwd: process.cwd(),
        url: baseURL,
      },
});
