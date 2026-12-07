# Accessibility findings

Automated and manual accessibility checks against [SauceDemo](https://www.saucedemo.com), a public practice site. Automated scans use [axe-core](https://github.com/dequelabs/axe-core) through `@axe-core/playwright`, limited to WCAG 2.x level A and AA rules (`tests/accessibility.spec.ts`).

## Summary

| Page | Violations | Rules passed | Needs review |
| --- | --- | --- | --- |
| Login | 0 | 18 | 0 |
| Products | 0 | 25 | 1 (3 elements) |
| Cart | 0 | 23 | 0 |
| Checkout (information) | 0 | 26 | 0 |

Zero violations does not mean the pages are accessible. It means no rule that a tool can check was broken. Keyboard behavior, screen reader announcements, focus order and the quality of text alternatives need a person.

## Needs review: color contrast on the products page

axe reported one rule, `color-contrast` (WCAG 1.4.3 Contrast (Minimum), level AA), as "needs review" on three elements. In each case axe could not determine the background color, so it did not decide. Each one was checked by hand.

| # | Element | Why axe did not decide | Manual check | Conclusion |
| --- | --- | --- | --- | --- |
| 1 | Sort filter text ("Name (A to Z)") | Background comes from a pseudo-element | Text `#132322` on white: 16.26:1 (minimum 4.5:1) | False positive |
| 2 | Sort filter `select` | Background comes from a pseudo-element | The browser reports no contrast information. The visible filter text is the element in #1 | False positive, covered by #1 |
| 3 | Description of the "Sauce Labs Onesie" product | Element partially overlaps other elements | Text `#132322` on white: 16.26:1. No visual overlap observed | False positive |

How to reproduce: run `npx playwright test -g "Accessibility"` and open the `axe-needs-review` attachment in the HTML report, then inspect each element in the browser DevTools and read the contrast ratio from the color picker.

## Not covered yet

- Keyboard navigation (tab order, focus visibility, submitting with Enter)
- Screen reader behavior