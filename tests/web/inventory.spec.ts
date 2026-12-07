import { test, expect } from '../../fixtures';
import { toNumber } from '../../utils/money';

test('Inventory - sorting by price low to high orders the products', { tag: '@regression' }, async ({ loggedInInventoryPage }) => {
  await loggedInInventoryPage.sortBy('Price (low to high)');

  await expect.poll(async () => {
    const prices = (await loggedInInventoryPage.prices().allInnerTexts()).map(toNumber);
    return prices.every((price, i) => i === 0 || prices[i - 1] <= price);
  }).toBe(true);
});