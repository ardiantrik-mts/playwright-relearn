import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../pages/LoginPage';

test.beforeEach(async ({ page }) => {
    await page.goto('https://employers.staging.ethicalstg.com.au/');
    const loginPage = new LoginPage(page);

    await loginPage.login('ardiantest', 'Qwerty123!@#');

    await page.getByRole('button', { name: 'Post a job ad' }).click();

});

test('Component job ads form exist', async ({ page }) => {

    await expect(page.getByTestId('title')).toBeVisible();

});

test('Success login', async ({ page }) => {
    await page.getByTestId('title').fill('Job Title');
    await page.getByTestId('textarea').fill('this is short description ssssssssssssssssssssssssssssssssssss');
    await page.getByRole('button', { name: 'Help me write my ad' }).click();
    await page.getByRole('button', { name: 'Receive job applications through another recruitment platform' }).click();
    await page.getByRole('textbox', { name: 'https://www.url.com/link' }).fill('www.google.com');

    await page.locator('#ej-date-picker').click();
    await page.getByRole('button', { name: 'Move forward to switch to the next month.' }).click();
    await page.getByRole('button', { name: 'Sunday, January 3, 2027' }).click(); // choose the third day of the next month date

    await page.getByText('Please select a location').click();
    await page.locator('#locationInput0').fill('Melbourne');
    await page.locator('#react-select-7-option-0').click();

    // await page.getByText('Type to choose a town, suburb or region in Melbourne').click();
    // await page.locator('#locationInput0').fill('Melbourne');
    // await page.getByTestId('option-Melbourne').click();
    

    await page.getByText('On-site').click();
    await page.getByRole('checkbox', { name: 'Full Time' }).check();
    await page.getByRole('checkbox', { name: 'Social Enterprise' }).check();
    await page.getByRole('checkbox', { name: 'Green Architecture/Property' }).check();
    await page.getByRole('checkbox', { name: 'Green Energy' }).check();
    await page.getByRole('checkbox', { name: 'Green Products and Services' }).check();

    await page.getByText('Annual salary', { exact: true }).click();
    await page.getByRole('textbox', { name: 'Minimum salary' }).fill('1,00');
    await page.getByRole('textbox', { name: 'Maximum salary' }).fill('150');

    await page.getByRole('button', { name: 'Next Step: Preview your job ad' }).click();

    await expect(page.getByText('Job locality is required').nth(1)).toBeVisible();
    // await page.getByRole('button', { name: 'Submit for approval' }).click();
    // await expect(page.getByText('Thanks – your job ad has been')).toBeVisible();
    // await expect(page.getByText('You will be notified by email')).toBeVisible();
    // await expect(page.getByText('Pending approval')).toBeVisible();

});

