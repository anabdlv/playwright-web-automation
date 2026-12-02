import { test, expect } from '../fixtures';
import { users } from '../test-data/users';

test('Cart - adding a product updates the cart counter', { tag: '@smoke' }, async ({ loginPage, inventoryPage }) => {
  await loginPage.goto();
  await loginPage.login(users.standard.username, users.standard.password);
  await inventoryPage.addToCart("sauce-labs-backpack");
  await expect(inventoryPage.cartBadge()).toHaveText('1');
});