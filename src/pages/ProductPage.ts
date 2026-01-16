import { Locator, Page } from '@playwright/test';
import BasePage from './BasePage';

export default class ProductPage extends BasePage {
	constructor(readonly page: Page) {
		super(page);
	}

	private productCard(productName: string): Locator {
		return this.page.locator('li.productlist__product', {
			has: this.page.getByRole('heading', { name: productName }),
		});
	}
	async clickProduct(productName: string) {
		await this.productCard(productName).click();
		await this.page.waitForLoadState('networkidle');
	}

	async getProductPrice(productName: string): Promise<string> {
		const price = this.productCard(productName).locator('.productlist__current-price');

		await price.waitFor({ state: 'visible' });

		return (await price.textContent())!.trim();
	}
}
