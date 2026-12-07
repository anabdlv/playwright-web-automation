# Accessibility findings

Automated and manual accessibility checks against [SauceDemo](https://www.saucedemo.com), a public practice site. Automated scans use [axe-core](https://github.com/dequelabs/axe-core) through `@axe-core/playwright`, limited to WCAG 2.x level A and AA rules (`tests/web/accessibility.spec.ts`).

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

## Keyboard: the sort filter loses focus after changing the option

| Field | Detail |
| --- | --- |
| Page | Products |
| Problem | After changing the sort option with the keyboard, focus leaves the filter. The next key press has no effect, so a keyboard user must tab back to the filter after every change. |
| Criterion | WCAG 2.4.3 Focus Order (level A) |
| Severity | Moderate. The filter still works, but each change costs extra navigation. |
| How to reproduce | Log in, move focus to the sort filter with `Tab`, press the down arrow once. The list is re-sorted and the focus indicator disappears. |
| Automated check | Not detected by axe-core (0 violations). Found with `tests/web/keyboard.spec.ts`, kept as an expected failure (`test.fail`) until the site is fixed. |

## Not covered yet

- Screen reader behavior