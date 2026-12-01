# playwright-web-automation

End-to-end web test automation with Playwright and TypeScript, running against [SauceDemo](https://www.saucedemo.com), a public practice site.

This is a work in progress: I am building it step by step as a portfolio of code-based test automation.

## What's covered

Login scenarios:
- Valid user lands on the products page
- Locked out user sees an error message
- Wrong credentials show an error message
- Empty username shows an error message
- Empty password shows an error message

Each test asserts both the visible result (text or error message) and the page URL.

## Getting started

Requirements: Node.js (LTS) and Git.

```bash
git clone https://github.com/anabdlv/playwright-web-automation.git
cd playwright-web-automation
npm install
npx playwright install
npx playwright test
```

To open the HTML report after a run:

```bash
npx playwright show-report
```

## Project structure

- `tests/` - test specs
- `test-data/` - test users (the public SauceDemo accounts)
- `playwright.config.ts` - Playwright configuration (base URL, test id attribute, browsers)

## Roadmap

- Page Object Model
- Full purchase flow (login to checkout)
- Accessibility, API and data-driven tests
- CI with GitHub Actions