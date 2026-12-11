import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://employers.staging.ethicalstg.com.au/');
  await page.getByRole('textbox', { name: 'Enter your username' }).click();
  await page.getByRole('textbox', { name: 'Enter your username' }).fill('ardiantest');
  await page.getByRole('textbox', { name: 'Enter your password' }).click();
  await page.getByRole('textbox', { name: 'Enter your password' }).fill('Qwerty123!@#');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page).toHaveURL(/organisation/);
  await page.goto('https://employers.staging.ethicalstg.com.au/organisation?tab=pending');
  await page.getByTestId('toggle-button').click();
  await page.getByRole('link', { name: 'Sign out' }).click();
});