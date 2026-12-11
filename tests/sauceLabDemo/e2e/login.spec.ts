import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Swag Labs/);
});

test('Component login exist', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Expects page to have a heading with the name of Installation.
  await expect(page.locator('#user-name')).toBeVisible();
  await expect(page.locator('#password')).toBeVisible();
});

test('Success login', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('#user-name').fill('standard_user')
  await page.locator('#password').fill('secret_sauce')

  await page.getByRole('button', { name: 'Login' }).click()

  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});

