# Vitest Browser Mode on CI without `playwright install`

Minimal example running Vitest Browser Mode on GitHub Actions **without
downloading any Playwright browsers**. Playwright is only used as the
automation library; the browser itself is the system-installed Google Chrome,
selected with `launchOptions: { channel: 'chrome' }` in `vitest.config.ts`.

See [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

The workflow also drafts a second approach for skipping `playwright
install-deps`: the `playwright-deps-image` job bakes the system dependencies
into a Docker image on GHCR (rebuilt only when the locked Playwright version
changes), and the `test-container` job runs webkit + chromium inside that
image via [`vitest.config.container.ts`](vitest.config.container.ts).

## Run locally

Requires Google Chrome to be installed.

```sh
npm install
npm test
```
