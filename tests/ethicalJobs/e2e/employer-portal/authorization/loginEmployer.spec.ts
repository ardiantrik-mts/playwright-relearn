import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../pages/LoginPage';

test.beforeEach(async ({ page }) => {
  await page.goto('https://employers.staging.ethicalstg.com.au/');
});

test('Component login exist', async ({ page }) => {
  // Expect the page to have 2 input fields for username and password.
  await expect(page.locator('input[name="username"]')).toBeVisible();
  await expect(page.locator('input[name="password"]')).toBeVisible();
});

test('Success login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login('ardiantest', 'Qwerty123!@#');

    await expect(page).toHaveURL(/organisation/);
});

