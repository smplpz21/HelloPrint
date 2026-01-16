import { test } from '../fixtures/uiFixture';
import { readTestData } from '../src/utilities/helpers';

const data = readTestData('checkout-data');

test('Checkout - duplicate product', async ({
	homePage,
	categoryPage,
	productPage,
	productCustomizationPage,
	cartPage,
}) => {
	await homePage.clickHeaderNavigationLink(data.navLink);
	await categoryPage.clickCategoryItem(data.category.main, data.category.sub);
	await productPage.clickProduct(data.product);

	const productConfig = await productCustomizationPage.getProductConfig();

	await productCustomizationPage.clickOrderWithMyOwnDesignButton(data.addToCartButtonText);
	await cartPage.validateCartItem(productConfig);

	// Duplicate and validate duplicated item
	await cartPage.expectItemDuplicated(productConfig);
	// Validate cart items matches cart icon count
	await cartPage.expectCartIconCountToMatchItems();
	// Validate sum of prices of duplicated items are matched with total article price
	await cartPage.expectTotalArticlesToMatchItemSum();
});
