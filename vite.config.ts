import react from "@vitejs/plugin-react";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  test: {
    testTimeout: 6000,
    // The tests run in the Google Chrome that is already installed, because focus, dialogs and
    // dragging only mean something in a real browser.
    browser: {
      enabled: true,
      headless: true,
      screenshotFailures: false,
      provider: playwright({ launchOptions: { channel: "chrome" } }),
      // Tall enough to show the whole board: scrolling in the middle of a drag picks another card.
      instances: [{ browser: "chromium", viewport: { width: 1200, height: 1400 } }],
    },
  },
});
