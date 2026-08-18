import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

// Used by the container-based CI job. Unlike vitest.config.ts, this runs
// Playwright's own browsers instead of system Chrome. Webkit is included
// because it fails without the system libraries from `install-deps`,
// proving the pre-built image works.
export default defineConfig({
  test: {
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [{ browser: "chromium" }, { browser: "webkit" }],
    },
  },
});
