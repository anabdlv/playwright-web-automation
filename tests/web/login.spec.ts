import { test, expect } from '../../fixtures';
import { users } from '../../test-data/users';
import { invalidLoginCases } from '../../test-data/loginCases';

test('Login - valid user lands on products page', { tag: '@smoke' }, async ({ page, loginPage, inventoryPage }) => {
  await loginPage.goto();
  await loginPage.login(users.standard.username, users.standard.password);
  await expect(inventoryPage.title()).toHaveText('Products');
  await expect(inventoryPage.products()).toHaveCount(6);
  await expect(page).toHaveURL('/inventory.html');
});

for (const c of invalidLoginCases) {
  test(`Login - ${c.name} sees error message`, { tag: '@regression' }, async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login(c.username, c.password);
    await expect(loginPage.errorMessage()).toHaveText(c.message);
    await expect(page).toHaveURL('/');
  });
}