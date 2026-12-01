import { test, expect } from '@playwright/test';
import { users } from '../test-data/users';
import { LoginPage } from '../pages/LoginPage';

test('Login - valid user lands on products page', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(users.standard.username, users.standard.password);
  await expect(page.getByTestId('title')).toHaveText('Products');
  await expect(page).toHaveURL('/inventory.html');
});

test('Login - locked out user sees error message', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(users.lockedOut.username, users.lockedOut.password);
  await expect(page.getByTestId('error')).toHaveText('Epic sadface: Sorry, this user has been locked out.');
  await expect(page).toHaveURL('/');
});

test('Login - wrong credentials sees error message', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('invalid_user', 'invalid_password');
  await expect(page.getByTestId('error')).toHaveText('Epic sadface: Username and password do not match any user in this service');
  await expect(page).toHaveURL('/');
});

test('Login - empty username sees error message', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('', users.standard.password);
  await expect(page.getByTestId('error')).toHaveText('Epic sadface: Username is required');
  await expect(page).toHaveURL('/');
});

test('Login - empty password sees error message', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(users.standard.username, '');
  await expect(page.getByTestId('error')).toHaveText('Epic sadface: Password is required');
  await expect(page).toHaveURL('/');
});