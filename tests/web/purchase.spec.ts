import { test, expect } from '../../fixtures';
import { users } from '../../test-data/users';
import { buyer } from '../../test-data/buyer';

test('Purchase - complete flow from login to confirmation', { tag: '@smoke' }, async ({ page, loginPage, inventoryPage, cartPage, checkoutPage, checkoutOverviewPage, checkoutCompletePage }) => {
    await test.step('Log in', async () => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await expect(inventoryPage.title()).toHaveText('Products');
  });
    await test.step('Add a product to the cart', async () => {
    await inventoryPage.addToCart('sauce-labs-backpack');
    await expect(inventoryPage.cartBadge()).toHaveText('1');
  });
    await test.step('Open the cart and start checkout', async () => {
    await inventoryPage.openCart();
    await expect(cartPage.title()).toHaveText('Your Cart');
    await cartPage.checkout();
  });
    await test.step('Fill in buyer information', async () => {
    await expect(checkoutPage.title()).toHaveText('Checkout: Your Information');
    await checkoutPage.fillInformation(buyer.firstName, buyer.lastName, buyer.postalCode);
    await checkoutPage.continueToOverview();
  });
    await test.step('Review the order and finish', async () => {
    await expect(checkoutOverviewPage.title()).toHaveText('Checkout: Overview');
    await checkoutOverviewPage.finish();
  });
    await test.step('See the confirmation and go back', async () => {
    await expect(checkoutCompletePage.title()).toHaveText('Checkout: Complete!');
    await expect(checkoutCompletePage.confirmationHeader()).toHaveText('Thank you for your order!');
    await checkoutCompletePage.backToProducts();
    await expect(page).toHaveURL('/inventory.html');
  });
});