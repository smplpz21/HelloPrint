import { test } from '../../fixtures/uiFixture';
import { readTestData } from '../../src/utilities/helpers';

let productConfig: any;

test('Checkout - duplicate product', async ({
	homePage,
	categoryPage,
	productPage,
	productCustomizationPage,
	cartPage,
}, testInfo) => {
	const country = testInfo.project.name.toLowerCase(); // ie | gb
	const data = readTestData(`checkout-data-${country}`);

	await test.step('Navigate to product and customize page', async () => {
		await homePage.clickHeaderNavigationLink(data.navLink);
		await categoryPage.clickCategoryItem(data.category.main, data.category.sub);
		await productPage.clickProduct(data.product);
	});

	await test.step('Get Product config and Add to cart', async () => {
		productConfig = await productCustomizationPage.getProductConfig();
		await productCustomizationPage.clickOrderWithMyOwnDesignButton();
	});

	await test.step('Verify cart item details', async () => {
		await cartPage.validateCartItem(productConfig);
	});

	await test.step('Duplicate cart item and validate duplicated item details', async () => {
		// Duplicate and validate duplicated item
		await cartPage.expectItemDuplicated(productConfig);
		// Validate cart items matches cart icon count
		await cartPage.expectCartIconCountToMatchItems();
		// Validate sum of prices of duplicated items are matched with total article price
		await cartPage.expectTotalArticlesToMatchItemSum();
	});
});
