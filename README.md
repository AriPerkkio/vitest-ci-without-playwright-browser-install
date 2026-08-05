# Vitest Browser Mode on CI without `playwright install`

Minimal example running Vitest Browser Mode on GitHub Actions **without
downloading any Playwright browsers**. Playwright is only used as the
automation library; the browser itself is the system-installed Google Chrome,
selected with `launchOptions: { channel: 'chrome' }` in `vitest.config.ts`.

See [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

## Run locally

Requires Google Chrome to be installed.

```sh
npm install
npm test
```
