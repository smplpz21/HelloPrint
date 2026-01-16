import { expect, Locator, Page } from '@playwright/test';

export default class BasePage {
	constructor(readonly page: Page) {
		this.page = page;
	}

	async expectHeadingVisible(text: string) {
		await expect(this.page.getByRole('heading', { name: text })).toBeVisible();
	}

	async moveMouseAway() {
		await this.page.mouse.move(0, 0);
	}
}
