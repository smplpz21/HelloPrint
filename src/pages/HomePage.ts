import { Locator, Page } from '@playwright/test';
import BasePage from './BasePage';

export default class HomePage extends BasePage {
	constructor(readonly page: Page) {
		super(page);
	}

	private headerNavigation(headerNavigationName: string): Locator {
		return this.page
			.locator('.header__navigation-scrollable')
			.getByRole('link', { name: headerNavigationName });
	}

	async clickHeaderNavigationLink(headerNavigationName: string) {
		await this.headerNavigation(headerNavigationName).click();
		await this.moveMouseAway();
		await this.page.waitForLoadState('networkidle');
	}
}
