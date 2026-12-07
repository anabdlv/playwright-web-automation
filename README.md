<h1 align="center">Playwright Web Automation</h1>

<p align="center">
  End-to-end test automation for an e-commerce site, built with Playwright and TypeScript.
</p>

<p align="center">
  <a href="https://github.com/anabdlv/playwright-web-automation/actions/workflows/playwright.yml"><img src="https://github.com/anabdlv/playwright-web-automation/actions/workflows/playwright.yml/badge.svg" alt="Playwright Tests"></a>
  <img src="https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white" alt="Playwright">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/github/license/anabdlv/playwright-web-automation" alt="MIT license">
</p>

26 tests: 21 end-to-end tests run against [SauceDemo](https://www.saucedemo.com), a public practice site, covering login, cart, checkout, the full purchase flow, accessibility and keyboard navigation. 5 API tests run against [JSONPlaceholder](https://jsonplaceholder.typicode.com), a public practice API. The suite runs in Chromium, Firefox and WebKit on GitHub Actions on every push, and the HTML report is saved as an artifact of each run.

<p align="center">
  <img src="docs/report.png" alt="Playwright HTML report with all tests passing" width="720">
</p>

## What's covered

| Area | Spec | Tests | Tags |
| --- | --- | --- | --- |
| Login: valid user and four error cases (data-driven) | `tests/web/login.spec.ts` | 5 | `@smoke` `@regression` |
| Cart: counter and item removal | `tests/web/cart.spec.ts` | 2 | `@smoke` `@regression` |
| Checkout form: empty first name, last name and postal code (data-driven) | `tests/web/checkout.spec.ts` | 3 | `@regression` |
| Order overview: total equals items plus tax | `tests/web/checkout-overview.spec.ts` | 1 | `@regression` |
| Products: sorting by price | `tests/web/inventory.spec.ts` | 1 | `@regression` |
| Purchase flow: golden path from login to confirmation | `tests/web/purchase.spec.ts` | 1 | `@smoke` |
| Accessibility: axe-core scan of the login, products, cart and checkout pages (WCAG A and AA) | `tests/web/accessibility.spec.ts` | 4 | `@a11y` |
| Keyboard: login with Tab and Enter, sort filter with the arrow keys, and a known focus issue | `tests/web/keyboard.spec.ts` | 4 | `@a11y` |
| API: list, read, create, not found and empty filter on JSONPlaceholder | `tests/api/posts.spec.ts` | 5 | `@api` |

## Design decisions

- **Page Object Model.** One class per page in `pages/`. Locators are defined once and methods are named after user actions. Assertions stay in the tests, so a page class never decides what a test expects.
- **Fixtures instead of setup code.** Page objects are injected through `fixtures/index.ts`, and a `loggedInInventoryPage` fixture does the login before the test. Tests that are not about login start where they matter, and the login tests keep the login explicit.
- **Test data outside the tests.** Users, buyer data and the invalid input cases live in `test-data/`. Login and checkout error cases are one data-driven test each, so a new case is one new row.
- **Tags for the right run.** `@smoke` marks the tests that must pass for the system to be usable. `@regression` covers the broader checks. `@a11y` marks the accessibility checks.
- **No fixed waits.** Playwright's web-first assertions retry until the condition is met. Where a page changes after an action, such as sorting, `expect.poll` waits for the final state.
- **Accessibility checks.** An axe-core scan runs on four pages and the full result is attached to the report. Findings the tool could not decide on are checked by hand and written up in [docs/accessibility-findings.md](docs/accessibility-findings.md).
- **Keyboard navigation as a known issue.** One keyboard test fails on purpose: the sort filter loses focus after the list is re-sorted. It is marked with `test.fail`, so the suite stays green, the finding is documented in [docs/accessibility-findings.md](docs/accessibility-findings.md), and the test will warn as soon as the site is fixed.
- **API tests on a separate practice API.** SauceDemo has no public API, so the API tests target JSONPlaceholder. It does not validate input or save data, so the tests check status codes and the shape of the response, not stored state.

## Tech stack

Playwright, TypeScript, axe-core, GitHub Actions.

## Getting started

Requirements: Node.js (LTS) and Git.

```bash
git clone https://github.com/anabdlv/playwright-web-automation.git
cd playwright-web-automation
npm install
npx playwright install
npm test
```

Other useful commands:

```bash
npm run test:smoke                    # only the essential tests
npx playwright test --grep @regression  # only the regression tests
npm run report                        # open the HTML report after a run
```

## Project structure

```
tests/web/    end-to-end specs, one file per feature area
tests/api/    API specs
pages/        page objects, one class per page
fixtures/     custom fixtures: page objects and the logged-in state
test-data/    test users, buyer data and invalid input cases
docs/         accessibility findings and the report screenshot
utils/        small helpers, such as turning a price text into a number and running an axe scan
.github/      the CI workflow
```

## Roadmap

- [x] Page Object Model, fixtures and data-driven tests
- [x] Smoke and regression tags
- [x] CI with GitHub Actions
- [x] Accessibility scans with axe-core
- [x] Keyboard navigation tests
- [x] API tests
- [x] More browsers in CI

## About

Built by Ana Bárbara Vieira, QA engineer. [Connect on LinkedIn](https://www.linkedin.com/in/anabarbaravieira/)