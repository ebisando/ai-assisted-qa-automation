# Toronto Public Library QA Automation

TypeScript end-to-end and API checks built with Playwright Test. The UI suite covers the public Toronto Public Library catalogue; a small API example demonstrates HTTP status, content-type, and response-body validation against JSONPlaceholder.

## Project structure

```text
.
├── .github/workflows/playwright.yml   # GitHub Actions CI
├── docs/codex-workflow.md             # How Codex supported QA development
├── tests/
│   ├── api/jsonplaceholder.spec.ts    # Read-only API contract example
│   ├── fixtures/test.ts               # Shared TPL page-object fixtures
│   ├── pages/                         # Page Object Model
│   └── tpl-search.spec.ts             # TPL browser tests
├── playwright.config.ts               # Parallel workers, browser and reports
├── package.json
└── tsconfig.json
```

The TPL page objects keep selectors and reusable interactions out of test cases. The fixture creates page objects from Playwright’s isolated `page` fixture. API tests use Playwright’s `request` fixture and do not launch a browser.

## Requirements and setup

- Node.js 24 or another Playwright-supported current LTS release
- npm
- Chromium installed through Playwright

From the project root:

```bash
npm ci
npx playwright install chromium
```

## Run tests

```bash
# Run all UI and API tests
npm test

# Run only the JSONPlaceholder API example
npm run test:api

# Open Playwright UI mode
npm run test:ui

# Run with a visible browser
npm run test:headed

# Open the most recent HTML report
npm run report
```

Set `BASE_URL` to run the TPL UI checks against another compatible environment. Set `JSONPLACEHOLDER_BASE_URL` to point the API example at a compatible test service. The API test is read-only and uses `GET /posts/1`; see the [JSONPlaceholder endpoint guide](https://jsonplaceholder.typicode.com/).

## Current coverage

The TPL UI suite covers homepage/search access, a positive Harry Potter search, opening a matching book record and checking its format/availability, mixed-case and surrounding whitespace, a query-specific no-results state, and blank-query behavior. The API example checks a successful response, JSON content type, resource identifier, and non-empty title/body.

The latest TPL UI result is **6 passed, 0 failed**, as reported by the project owner. The API example is newly added and has not yet been included in that reported result.

Useful next coverage additions include keyboard-only search navigation, a misspelled title query, and resilient handling of catalogue service outages. Branch copy availability is intentionally not hard-coded because it changes over time.

## Reports and diagnostics

The HTML reporter writes to `playwright-report/`. On failure, Playwright retains traces, screenshots, and videos under `test-results/`. Both folders are ignored by Git and uploaded as workflow artifacts in GitHub Actions, including when a run fails.

## CI

GitHub Actions runs the complete suite on pushes, pull requests, and manual dispatch. It installs Chromium, runs `npm test`, and uploads the report and failure artifacts for 14 days.
