import { test, expect } from '@playwright/test';
import { users } from '../test-data/users';
import { LoginPage } from '../pages/LoginPage';
import { invalidLoginCases } from '../test-data/loginCases';
import { InventoryPage } from '../pages/InventoryPage';

test('Login - valid user lands on products page', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(users.standard.username, users.standard.password);
  const inventoryPage = new InventoryPage(page);
  await expect(inventoryPage.title()).toHaveText('Products');
  await expect(inventoryPage.products()).toHaveCount(6);
  await expect(page).toHaveURL('/inventory.html');
});

for (const c of invalidLoginCases) {
  test(`Login - ${c.name} sees error message`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(c.username, c.password);
    await expect(page.getByTestId('error')).toHaveText(c.message);
    await expect(page).toHaveURL('/');
  });
}