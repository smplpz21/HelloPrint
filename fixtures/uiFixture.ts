import { test as baseTest, BrowserContext, Page } from '@playwright/test';
import HomePage from '../src/pages/HomePage';
import CategoryPage from '../src/pages/CategoryPage';
import ProductPage from '../src/pages/ProductPage';
import ProductCustomizationPage from '../src/pages/ProductCustomizationPage';
import CartPage from '../src/pages/CartPage';

type customBrowserContext = {
	context: BrowserContext;
	customPageFixture: Page;
};

type pageObjects = {
	homePage: HomePage;
	categoryPage: CategoryPage;
	productPage: ProductPage;
	productCustomizationPage: ProductCustomizationPage;
	cartPage: CartPage;
};

const customTest = baseTest.extend<customBrowserContext & pageObjects>({
	context: async ({ browser }, use) => {
		const context = await browser.newContext();
		await use(context);
		await context.close();
	},
	customPageFixture: async ({ context, baseURL }, use) => {
		const page = await context.newPage();
		await page.goto(baseURL!);
		console.log(`Navigated to: ${baseURL}`);
		if (baseURL!.includes('ie')) {
			await page.getByRole('button', { name: 'Accept all' }).click();
		} else if (baseURL!.includes('es')) {
			await page.getByRole('button', { name: 'Aceptar todo' }).click();
		}

		await use(page);
	},
	homePage: async ({ customPageFixture }, use) => {
		use(new HomePage(customPageFixture));
	},
	categoryPage: async ({ customPageFixture }, use) => {
		use(new CategoryPage(customPageFixture));
	},
	productPage: async ({ customPageFixture }, use) => {
		use(new ProductPage(customPageFixture));
	},
	productCustomizationPage: async ({ customPageFixture }, use) => {
		use(new ProductCustomizationPage(customPageFixture));
	},
	cartPage: async ({ customPageFixture }, use) => {
		use(new CartPage(customPageFixture));
	},
});

export const test = customTest;
export const expect = customTest.expect;
