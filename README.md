# workshopone

Playwright end-to-end test suite covering registration through order
completion on [automationexercise.com](https://automationexercise.com), a
public demo e-commerce site.

## Prerequisites

- [Node.js](https://nodejs.org/) LTS
- npm

## Setup

```bash
npm install
npx playwright install --with-deps
```

## Running the tests

```bash
npm test                                                     # all projects: chromium, firefox, webkit
npx playwright test tests/purchase.spec.js --project=chromium
npx playwright test tests/purchase.spec.js --project=chromium --headed
npm run report                                                # open the last HTML report
```

The suite must be run as a whole file — the test cases run serially and
each depends on state left by the previous one (see
[plan.md](./plan.md)).

## Project structure

```
pages/    Page Object classes (one per site page), extending BasePage
tests/    Playwright spec files
utils/    Shared/generated test data (credentials, payment details)
```

## CI

Tests run automatically on push/PR to `main`/`master` via
[GitHub Actions](.github/workflows/playwright.yml), which uploads the HTML
report as a build artifact.

## More

See [plan.md](./plan.md) for the detailed test flow, test data strategy,
known site quirks, and data-safety notes.
