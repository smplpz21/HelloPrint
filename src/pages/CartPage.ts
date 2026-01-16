import { expect, Locator, Page } from '@playwright/test';
import BasePage from './BasePage';
import { normalizeTitle } from '../utilities/helpers';

export default class CartPage extends BasePage {
	readonly cartItems: Locator;

	constructor(readonly page: Page) {
		super(page);
		this.cartItems = page.locator('.new-cart-item');
	}

	// DYNAMIC LOCATORS

	private cartItem(productName: string, index = 0): Locator {
		const safeName = normalizeTitle(productName);

		return this.cartItems
			.filter({
				has: this.page.locator('.new-cart-item__heading', {
					hasText: new RegExp(safeName, 'i'),
				}),
			})
			.nth(index);
	}

	private cartItemPrice(productName: string): Locator {
		// Exclude strikethrough/old prices
		return this.cartItem(productName).locator(
			'.new-cart-item__price-wrapper span:not(.new-cart-item__price--before)'
		);
	}

	private cartItemDetailRow(productName: string, label: string): Locator {
		return this.cartItem(productName).locator('tr', {
			has: this.page.locator('td strong', { hasText: new RegExp(label, 'i') }),
		});
	}

	private cartItemDetailValue(productName: string, label: string): Locator {
		return this.cartItemDetailRow(productName, label).locator(
			'.new-cart-item__details-table--cell-value'
		);
	}

	editButton(productName: string, index = 0): Locator {
		return this.cartItem(productName, index).locator('button.button--icon-only').first();
	}

	duplicateButton(productName: string, index = 0): Locator {
		return this.cartItem(productName, index).locator('button.button--icon-only').nth(1);
	}

	// METHODS

	async getCartItemPrice(productName: string): Promise<number> {
		await expect(this.cartItems.first()).toBeVisible();

		const price = this.cartItemPrice(productName);
		await expect(price).toBeVisible();

		const priceText = await price.textContent();

		return Number(
			priceText
				?.replace(/[^\d.,]/g, '')
				.replace(',', '.')
				.trim()
		);
	}

	async getCartSkuValue(productName: string, label: string, expected: string): Promise<string> {
		const row = this.cartItem(productName).locator('tr', {
			has: this.page.locator('td strong', { hasText: new RegExp(label, 'i') }),
			hasText: expected,
		});

		const value = row.locator('.new-cart-item__details-table--cell-value');
		await expect(value).toBeVisible();
		return (await value.textContent())!.trim();
	}

	async validateCartItem(config: {
		title: string;
		selections: Record<string, string>;
		price: number;
	}) {
		await expect(this.cartItems.first()).toBeVisible();

		// Price
		const cartPrice = await this.getCartItemPrice(config.title);
		expect(cartPrice).toBeGreaterThan(0);

		// SKU selections
		for (const [label, expectedValue] of Object.entries(config.selections)) {
			const cartValue = await this.getCartSkuValue(config.title, label, expectedValue);
			expect(cartValue).toBe(expectedValue);
		}
	}

	async clickEdit(productName: string, index = 0) {
		const btn = this.editButton(productName, index);
		await expect(btn).toBeVisible();
		await btn.click();
	}

	async clickDuplicate(productName: string, index = 0) {
		const btn = this.duplicateButton(productName, index);
		await expect(btn).toBeVisible();
		await btn.click();
		const loader = this.page.locator('.loader-logo__wrapper').first();

		await expect(loader).toBeVisible();
		await expect(loader).toBeHidden();
	}

	async expectItemDuplicated(config: {
		title: string;
		selections: Record<string, string>;
		price: number;
	}) {
		const normalizedTitle = normalizeTitle(config.title);

		const items = this.cartItems.filter({
			has: this.page.getByRole('heading', {
				name: new RegExp(normalizedTitle, 'i'),
			}),
		});

		const countBefore = await items.count();

		await this.clickDuplicate(config.title);

		// Wait for duplication to appear
		await expect.poll(async () => await items.count()).toBeGreaterThan(countBefore);

		const countAfter = await items.count();
		const duplicatedIndex = countAfter - 1;

		await this.validateCartItemAtIndex(config, duplicatedIndex);
	}

	async validateCartItemAtIndex(
		config: {
			title: string;
			selections: Record<string, string>;
			price: number;
		},
		index: number
	) {
		const normalizedTitle = normalizeTitle(config.title);

		const item = this.cartItems
			.filter({
				has: this.page.locator('.new-cart-item__heading', {
					hasText: new RegExp(normalizedTitle, 'i'),
				}),
			})
			.nth(index);

		await expect(item).toBeVisible();

		const prices = await this.getAllCartItemPrices();
		const originalPrice = prices[0];
		const duplicatedPrice = prices[index];

		expect(duplicatedPrice).toBeCloseTo(originalPrice, 2);

		for (const [label, expectedValue] of Object.entries(config.selections)) {
			const row = item.locator('tr', {
				has: this.page.locator('td strong', { hasText: new RegExp(label, 'i') }),
			});

			const value = row.locator('.new-cart-item__details-table--cell-value', {
				hasText: expectedValue,
			});

			await expect(value).toBeVisible();

			const text = await value.textContent();
			expect(text?.trim()).toBe(expectedValue);
		}
	}

	async expectCartIconCountToMatchItems() {
		const badge = this.page.locator('#cart-with-items .quantities');

		await expect(badge).toBeVisible();

		const badgeText = await badge.textContent();
		const badgeCount = Number(badgeText?.trim());

		const itemsCount = await this.cartItems.count();

		expect(itemsCount).toBe(badgeCount);
	}

	async getAllCartItemPrices(): Promise<number[]> {
		const prices = this.cartItems.locator(
			'.new-cart-item__price-wrapper span:not(.new-cart-item__price--before)'
		);

		const count = await prices.count();
		const values: number[] = [];

		for (let i = 0; i < count; i++) {
			const text = await prices.nth(i).textContent();
			const value = Number(
				text
					?.replace(/[^\d.,]/g, '')
					.replace(',', '.')
					.trim()
			);
			values.push(value);
		}

		return values;
	}

	async getTotalArticlesPrice(): Promise<number> {
		const row = this.page.locator('tr', {
			hasText: /total articles|total de productos/i,
		});

		const valueCell = row.locator('td').last();

		await expect(valueCell).toHaveText(/\d/);

		const text = await valueCell.textContent();

		return Number(
			text
				?.replace(/[^\d.,]/g, '')
				.replace(',', '.')
				.trim()
		);
	}

	async expectTotalArticlesToMatchItemSum() {
		const prices = await this.getAllCartItemPrices();
		const sum = prices.reduce((acc, p) => acc + p, 0);

		const totalArticles = await this.getTotalArticlesPrice();

		expect(totalArticles).toBeCloseTo(sum, 2);
	}
}
