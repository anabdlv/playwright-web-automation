import { test, expect } from '../../fixtures';
import { buyer } from '../../test-data/buyer';
import { toNumber } from '../../utils/money';

test('Checkout overview - total equals items plus tax', { tag: '@regression' }, async ({ loggedInInventoryPage, cartPage, checkoutPage, checkoutOverviewPage }) => {
  await loggedInInventoryPage.addToCart('sauce-labs-backpack');
  await loggedInInventoryPage.addToCart('sauce-labs-bolt-t-shirt');
  await loggedInInventoryPage.openCart();
  await cartPage.checkout();
  await checkoutPage.fillInformation(buyer.firstName, buyer.lastName, buyer.postalCode);
  await checkoutPage.continueToOverview();

  await expect(checkoutOverviewPage.itemPrices()).toHaveCount(2);

  const prices = await checkoutOverviewPage.itemPrices().allInnerTexts();
  const itemsSum = prices.reduce((sum, price) => sum + toNumber(price), 0);
  const subtotal = toNumber(await checkoutOverviewPage.subtotal().innerText());
  const tax = toNumber(await checkoutOverviewPage.tax().innerText());
  const total = toNumber(await checkoutOverviewPage.total().innerText());

  expect(itemsSum).toBeCloseTo(subtotal, 2);
  expect(subtotal + tax).toBeCloseTo(total, 2);
});