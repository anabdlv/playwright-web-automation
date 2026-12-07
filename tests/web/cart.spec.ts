import { test, expect } from '../../fixtures';
import { users } from '../../test-data/users';

test('Cart - adding a product updates the cart counter', { tag: '@smoke' }, async ({ loggedInInventoryPage }) => {
  await loggedInInventoryPage.addToCart('sauce-labs-backpack');
  await expect(loggedInInventoryPage.cartBadge()).toHaveText('1');
});

test('Cart - removing a product empties the cart', { tag: '@regression' }, async ({ page, loggedInInventoryPage, cartPage }) => {
  await loggedInInventoryPage.addToCart('sauce-labs-backpack');
  await loggedInInventoryPage.openCart();
  await expect(page).toHaveURL('/cart.html');
  await expect(cartPage.items()).toHaveCount(1);

  await cartPage.removeItem('sauce-labs-backpack');
  await expect(cartPage.items()).toHaveCount(0);
  await expect(loggedInInventoryPage.cartBadge()).toHaveCount(0);
});
