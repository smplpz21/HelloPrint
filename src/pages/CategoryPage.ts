import { Locator, Page } from '@playwright/test';
import BasePage from './BasePage';

export default class CategoryPage extends BasePage {
	constructor(readonly page: Page) {
		super(page);
	}

	private categoryBlock(categoryName: string): Locator {
		return this.page.locator('.home-block-z__category', {
			has: this.page.locator('.home-block-z__category-title', {
				hasText: categoryName,
			}),
		});
	}

	private categoryItem(categoryName: string, itemName: string): Locator {
		return this.categoryBlock(categoryName).locator('.home-block-z__category-list a', {
			hasText: itemName,
		});
	}

	async clickCategoryItem(categoryName: string, itemName: string) {
		await this.categoryItem(categoryName, itemName).click();
		await this.page.waitForLoadState('networkidle');
	}
}
