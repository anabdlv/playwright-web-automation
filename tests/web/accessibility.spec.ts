import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '../../fixtures';
import { scanPage } from '../../utils/accessibility';

test('Accessibility - login page', { tag: '@a11y' }, async ({ page, loginPage }, testInfo) => {
  await loginPage.goto();
  const results = await scanPage(page, testInfo);
  expect(results.violations).toEqual([]);
});

test('Accessibility - products page', { tag: '@a11y' }, async ({ page, loggedInInventoryPage }, testInfo) => {
  await expect(loggedInInventoryPage.products()).toHaveCount(6);
  const results = await scanPage(page, testInfo);
  expect(results.violations).toEqual([]);
});

test('Accessibility - cart page', { tag: '@a11y' }, async ({ page, loggedInInventoryPage, cartPage }, testInfo) => {
  await loggedInInventoryPage.addToCart('sauce-labs-backpack');
  await loggedInInventoryPage.openCart();
  await expect(cartPage.title()).toHaveText('Your Cart');

  const results = await scanPage(page, testInfo);
  expect(results.violations).toEqual([]);
});

test('Accessibility - checkout information page', { tag: '@a11y' }, async ({ page, loggedInInventoryPage, cartPage, checkoutPage }, testInfo) => {
  await loggedInInventoryPage.addToCart('sauce-labs-backpack');
  await loggedInInventoryPage.openCart();
  await cartPage.checkout();
  await expect(checkoutPage.title()).toHaveText('Checkout: Your Information');

  const results = await scanPage(page, testInfo);
  expect(results.violations).toEqual([]);
});