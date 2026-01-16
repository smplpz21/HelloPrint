import { expect, Locator, Page } from '@playwright/test';
import BasePage from './BasePage';

export default class ProductCustomizationPage extends BasePage {
	private skuSteps: Locator;
	private totalPrice: Locator;
	private productTitle: Locator;
	private addToCartButton: Locator;
	private printRunValue: Locator;

	constructor(readonly page: Page) {
		super(page);
		this.skuSteps = page.locator('.sku-step');
		this.printRunValue = page
			.locator('.sku-step__title', { hasText: 'Print run' })
			.locator('.sku-step__title-text');
		this.totalPrice = page.locator('.sku-total-price__value[data-price]');
		this.productTitle = page.locator('h1.sku-title');
		this.addToCartButton = page.getByRole('button', { name: 'Order with my own design' });
	}

	private addToCartbutton(buttonName: string) {
		return this.page.getByRole('button', { name: buttonName });
	}

	private skuOption(optionName: string): Locator {
		return this.page.locator('.sku-step__option > a', {
			has: this.page.locator('.option-item__text', { hasText: optionName }),
		});
	}

	async selectSkuOptions(selections: Record<string, string>) {
		for (const [, optionText] of Object.entries(selections)) {
			const option = this.skuOption(optionText).first();
			await option.click();
			const loader = this.page.locator(
				'.sku-steps__container > div > .loader-logo__wrapper > .loader-logo__icon'
			);

			await expect(loader).toBeVisible();
			await expect(loader).toBeHidden();
		}
	}

	async getAllSelectedSkuValues(): Promise<Record<string, string>> {
		const values: Record<string, string> = {};

		await this.skuSteps.first().waitFor({ state: 'visible' });

		const titles = await this.skuSteps.locator('.sku-step__title').allTextContents();
		const selected = await this.skuSteps.locator('.selected-attribute').allTextContents();

		for (let i = 0; i < titles.length; i++) {
			const titleText = titles[i];
			const valueText = selected[i];

			if (titleText && valueText) {
				const cleanTitle = titleText.split(':')[0].trim();
				values[cleanTitle] = valueText.trim();
			}
		}

		const printRun = await this.printRunValue.textContent();
		if (printRun) {
			values['Print run'] = printRun.trim();
		}

		return values;
	}

	async getSkuTotalPriceRaw(): Promise<number> {
		await this.totalPrice.waitFor({ state: 'visible' });
		const raw = await this.totalPrice.getAttribute('data-price');
		return Number(raw);
	}

	async getProductTitle(): Promise<string> {
		await this.productTitle.waitFor({ state: 'visible' });
		return (await this.productTitle.textContent())!.trim();
	}

	async getProductConfig() {
		return {
			title: await this.getProductTitle(),
			selections: await this.getAllSelectedSkuValues(),
			price: await this.getSkuTotalPriceRaw(),
		};
	}

	async clickOrderWithMyOwnDesignButton(buttonName: string = 'Add to cart') {
		await this.addToCartbutton(buttonName).click();
		await this.page.waitForLoadState('domcontentloaded');
		await expect(this.page).toHaveURL(/\/basket/);
	}
}
