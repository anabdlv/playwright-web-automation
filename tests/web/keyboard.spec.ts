import { test, expect } from '../../fixtures';
import { users } from '../../test-data/users';

test('Keyboard - login form works with Tab and Enter', { tag: '@a11y' }, async ({ page, loginPage }) => {
  await loginPage.goto();
  await expect(page.getByTestId('login-button')).toBeVisible();

  await page.keyboard.press('Tab');
  await expect(page.getByTestId('username')).toBeFocused();
  await page.keyboard.type(users.standard.username);

  await page.keyboard.press('Tab');
  await expect(page.getByTestId('password')).toBeFocused();
  await page.keyboard.type(users.standard.password);

  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/inventory.html');
});

test('Keyboard - submitting the empty login form with Enter shows the error', { tag: '@a11y' }, async ({ page, loginPage }) => {
  await loginPage.goto();
  await expect(page.getByTestId('login-button')).toBeVisible();

  await page.keyboard.press('Tab');
  await expect(page.getByTestId('username')).toBeFocused();
  await page.keyboard.press('Enter');

  await expect(loginPage.errorMessage()).toHaveText('Epic sadface: Username is required');
});

test('Keyboard - sort filter can be changed with the arrow keys', { tag: '@a11y' }, async ({ page, loggedInInventoryPage }) => {
  await expect(loggedInInventoryPage.products()).toHaveCount(6);

  const sortFilter = page.getByTestId('product-sort-container');
  await sortFilter.focus();
  await page.keyboard.press('ArrowDown');

  await expect(sortFilter).toHaveValue('za');
});

test('Keyboard - sort filter keeps focus after the list is re-sorted', { tag: '@a11y' }, async ({ page, loggedInInventoryPage }) => {
  test.fail(true, 'Known issue: the filter loses keyboard focus after sorting (see docs/accessibility-findings.md)');

  await expect(loggedInInventoryPage.products()).toHaveCount(6);

  const sortFilter = page.getByTestId('product-sort-container');
  await sortFilter.focus();
  await page.keyboard.press('ArrowDown');

  await expect(sortFilter).toHaveValue('za');
  await expect(sortFilter).toBeFocused();
});