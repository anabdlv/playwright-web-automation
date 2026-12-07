import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '../fixtures';

test('Accessibility - login page', { tag: '@a11y' }, async ({ page, loginPage }, testInfo) => {
  await loginPage.goto();

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    .analyze();

  await testInfo.attach('axe-violations', {
    body: JSON.stringify(results.violations, null, 2),
    contentType: 'application/json',
  });

  console.log(`Violations: ${results.violations.length}, passes: ${results.passes.length}, needs review: ${results.incomplete.length}`);
});

test('Accessibility - products page', { tag: '@a11y' }, async ({ page, loggedInInventoryPage }, testInfo) => {
  await expect(loggedInInventoryPage.products()).toHaveCount(6);

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    .analyze();

  await testInfo.attach('axe-violations', {
    body: JSON.stringify(results.violations, null, 2),
    contentType: 'application/json',
  });
    await testInfo.attach('axe-needs-review', {
    body: JSON.stringify(results.incomplete, null, 2),
    contentType: 'application/json',
  });

  console.log(`Violations: ${results.violations.length}, passes: ${results.passes.length}, needs review: ${results.incomplete.length}`);
});