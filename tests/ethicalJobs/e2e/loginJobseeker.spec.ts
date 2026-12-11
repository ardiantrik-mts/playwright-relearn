import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.staging.ethicalstg.com.au/sign-in');


  await page.locator('input[placeholder="Type password to continue"]').fill('ethicaljobs')
  await page.locator('button[type="submit"]').click()
  await expect(page).toHaveURL('https://www.staging.ethicalstg.com.au/sign-in');
});

test('Component login exist', async ({ page }) => {

  // Expects page to have a heading with the name of Installation.
  await expect(page.locator('input[name="email"]')).toBeVisible();
  await expect(page.locator('input[name="password"]')).toBeVisible();
});

test('Success login', async ({ page }) => {
    await page.locator('input[name="email"]').fill('ian.js007@ejtest.com')
    await page.locator('input[name="password"]').fill('qweqweqwe')

    await page.locator('button[aria-label="Sign in"]').click()

    await expect(page).toHaveURL('https://www.staging.ethicalstg.com.au');
    await expect(page.getByTestId('logged-in-dropdown')).toBeVisible();
});

