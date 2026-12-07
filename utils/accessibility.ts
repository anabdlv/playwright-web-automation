import AxeBuilder from '@axe-core/playwright';
import { Page, TestInfo } from '@playwright/test';

export async function scanPage(page: Page, testInfo: TestInfo) {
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
  return results;
}