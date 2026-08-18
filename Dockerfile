# CI image with Playwright system dependencies pre-installed, so jobs don't
# need to run the slow `playwright install-deps` on every run. Browsers are
# NOT baked in; jobs install those (cheap and separately cacheable).
# git is required by actions/checkout inside container jobs.
FROM node:24-bookworm-slim

ARG PLAYWRIGHT_VERSION
RUN apt-get update \
  && apt-get install -y --no-install-recommends git ca-certificates \
  && npx -y "playwright@${PLAYWRIGHT_VERSION}" install-deps \
  && rm -rf /var/lib/apt/lists/*
