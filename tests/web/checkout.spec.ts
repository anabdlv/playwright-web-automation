import { test, expect } from '../../fixtures';
import { invalidCheckoutCases } from '../../test-data/checkoutCases';

for (const c of invalidCheckoutCases) {
  test(`Checkout - ${c.name} shows an error`, { tag: '@regression' }, async ({ page, loggedInInventoryPage, cartPage, checkoutPage }) => {
    await loggedInInventoryPage.addToCart('sauce-labs-backpack');
    await loggedInInventoryPage.openCart();
    await cartPage.checkout();
    await checkoutPage.fillInformation(c.firstName, c.lastName, c.postalCode);
    await checkoutPage.continueToOverview();
    await expect(checkoutPage.errorMessage()).toHaveText(c.message);
    await expect(page).toHaveURL('/checkout-step-one.html');
  });
}