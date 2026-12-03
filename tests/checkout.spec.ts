import { test, expect } from '../fixtures';
import { users } from '../test-data/users';
import { invalidCheckoutCases } from '../test-data/checkoutCases';

for (const c of invalidCheckoutCases) {
  test(`Checkout - ${c.name} shows an error`, { tag: '@regression' }, async ({ page, loginPage, inventoryPage, cartPage, checkoutPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();
    await checkoutPage.fillInformation(c.firstName, c.lastName, c.postalCode);
    await checkoutPage.continueToOverview();
    await expect(checkoutPage.errorMessage()).toHaveText(c.message);
    await expect(page).toHaveURL('/checkout-step-one.html');
  });
}