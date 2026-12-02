# playwright-web-automation

End-to-end web test automation with Playwright and TypeScript, running against [SauceDemo](https://www.saucedemo.com), a public practice site.

This is a work in progress: I am building it step by step as a portfolio of code-based test automation.

## What's covered

- **Login** (`tests/login.spec.ts`): valid user lands on the products page; locked out user, wrong credentials, empty username and empty password show the right error. The four error cases are a single data-driven test.
- **Cart** (`tests/cart.spec.ts`): adding a product updates the cart counter.
- **Purchase flow** (`tests/purchase.spec.ts`): complete golden path from login to order confirmation, split into named steps that show up in the report.

## Highlights

- **Page Object Model**: one class per page in `pages/`, with locators defined once and methods named after user actions. Assertions stay in the tests.
- **Custom fixtures**: page objects are injected into tests (`fixtures/index.ts`), so tests don't build them by hand.
- **Test data kept out of the tests**: users, buyer data and login cases live in `test-data/`.
- **Tags**: `@smoke` marks the essential tests, so they can run on their own.
- **Web-first assertions**: no fixed waits; Playwright retries until the condition is met.

## Getting started

Requirements: Node.js (LTS) and Git.

```bash
git clone https://github.com/anabdlv/playwright-web-automation.git
cd playwright-web-automation
npm install
npx playwright install
npx playwright test
```

Run only the smoke tests:

```bash
npx playwright test --grep @smoke
```

Open the HTML report after a run:

```bash
npx playwright show-report
```

## Project structure

- `tests/` - test specs, grouped by feature area
- `pages/` - page objects
- `fixtures/` - custom fixtures that provide the page objects
- `test-data/` - test users, buyer data and login cases
- `playwright.config.ts` - Playwright configuration (base URL, test id attribute, browsers)

## Roadmap

- More cart and checkout scenarios (remove item, empty fields, order total, sorting)
- Accessibility, API and data-driven tests
- Additional browsers and CI with GitHub Actions