import { test, expect } from '../fixtures';
import { users } from '../test-data/users';

test('Cart - adding a product updates the cart counter', { tag: '@smoke' }, async ({ loginPage, inventoryPage }) => {
  await loginPage.goto();
  await loginPage.login(users.standard.username, users.standard.password);
  await inventoryPage.addToCart("sauce-labs-backpack");
  await expect(inventoryPage.cartBadge()).toHaveText('1');
});

test('Cart - removing a product empties the cart', { tag: '@regression' }, async ({ page, loginPage, inventoryPage, cartPage }) => {
  await loginPage.goto();
  await loginPage.login(users.standard.username, users.standard.password);
  await inventoryPage.addToCart('sauce-labs-backpack');
  await inventoryPage.openCart();
  await expect(page).toHaveURL('/cart.html');
  await expect(cartPage.items()).toHaveCount(1);
  await cartPage.removeItem('sauce-labs-backpack');
  await expect(cartPage.items()).toHaveCount(0);
  await expect(inventoryPage.cartBadge()).toHaveCount(0);
});