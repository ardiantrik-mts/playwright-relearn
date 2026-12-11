import { Locator, Page } from '@playwright/test';

export class LoginPage {
	readonly page: Page;
	readonly emailInput: Locator;
	readonly passwordInput: Locator;
	readonly signInButton: Locator;

	constructor(page: Page) {
		this.page = page;
		this.emailInput = page.locator('input[name="username"]');
		this.passwordInput = page.locator('input[name="password"]');
		this.signInButton = page.locator('button[type="submit"]');
	}

	async goto(): Promise<void> {
		await this.page.goto('https://employers.staging.ethicalstg.com.au/');
	}

	async login(email: string, password: string): Promise<void> {
		await this.emailInput.fill(email);
		await this.passwordInput.fill(password);
		await this.signInButton.click();
	}
}
