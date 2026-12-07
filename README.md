# playwright-web-automation

[![Playwright Tests](https://github.com/anabdlv/playwright-web-automation/actions/workflows/playwright.yml/badge.svg)](https://github.com/anabdlv/playwright-web-automation/actions/workflows/playwright.yml)

End-to-end web test automation with Playwright and TypeScript, running against [SauceDemo](https://www.saucedemo.com), a public practice site. The suite runs on GitHub Actions on every push, and the HTML report is saved as an artifact of each run.

## What's covered

- **Login** (`tests/login.spec.ts`): a valid user lands on the products page; locked out user, wrong credentials, empty username and empty password show the right error. The error cases are a single data-driven test.
- **Cart** (`tests/cart.spec.ts`): adding a product updates the cart counter, and removing it empties the cart.
- **Checkout form** (`tests/checkout.spec.ts`): empty first name, last name or postal code shows the right error. The cases are data-driven.
- **Order overview** (`tests/checkout-overview.spec.ts`): the order total equals the sum of the items plus tax.
- **Products** (`tests/inventory.spec.ts`): sorting by price orders the product list.
- **Purchase flow** (`tests/purchase.spec.ts`): complete golden path from login to order confirmation, split into named steps that show up in the report.

## Highlights

- **Page Object Model**: one class per page in `pages/`, with locators defined once and methods named after user actions. Assertions stay in the tests.
- **Custom fixtures**: page objects are injected into tests (`fixtures/index.ts`). A `loggedInInventoryPage` fixture does the login before the test, so tests that are not about login start where they matter.
- **Test data kept out of the tests**: users, buyer data and the invalid login and checkout cases live in `test-data/`.
- **Tags**: `@smoke` marks the essential tests and `@regression` the broader checks, so each group can run on its own.
- **Web-first assertions**: no fixed waits; Playwright retries until the condition is met, and `expect.poll` is used where the page changes after an action.
- **Continuous integration**: GitHub Actions installs the dependencies and runs the suite on every push and pull request.

![Playwright HTML report with all tests passing](docs/report.png)

## Getting started

Requirements: Node.js (LTS) and Git.

```bash
git clone https://github.com/anabdlv/playwright-web-automation.git
cd playwright-web-automation
npm install
npx playwright install
npm test
```

Run only the smoke tests:

```bash
npm run test:smoke
```

Open the HTML report after a run:

```bash
npm run report
```

## Project structure

- `tests/` - test specs, one file per feature area
- `pages/` - page objects, one class per page
- `fixtures/` - custom fixtures that provide the page objects and the logged-in state
- `test-data/` - test users, buyer data and the invalid input cases
- `utils/` - small helpers, such as turning a price text into a number
- `.github/workflows/` - the CI workflow
- `playwright.config.ts` - Playwright configuration (base URL, test id attribute, browsers)

## Roadmap

- Accessibility checks and API tests
- Additional browsers in CI