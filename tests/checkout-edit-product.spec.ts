import { test } from '../fixtures/uiFixture';
import { readTestData } from '../src/utilities/helpers';

const data = readTestData('checkout-data');

test('Checkout - Update product', async ({
	homePage,
	categoryPage,
	productPage,
	productCustomizationPage,
	cartPage,
}) => {
	await homePage.clickHeaderNavigationLink(data.navLink);
	await categoryPage.clickCategoryItem(data.category.main, data.category.sub);
	await productPage.getProductPrice(data.product);
	await productPage.clickProduct(data.product);

	// Validate product config
	const productConfig = await productCustomizationPage.getProductConfig();
	await productCustomizationPage.clickOrderWithMyOwnDesignButton('Order with my own design');
	await cartPage.validateCartItem(productConfig);

	// Click Edit
	await cartPage.clickEdit(data.product);
	await productCustomizationPage.selectSkuOptions(data.selectionsConfig);

	// Update product details and validate
	const productConfig2 = await productCustomizationPage.getProductConfig();
	await productCustomizationPage.clickOrderWithMyOwnDesignButton();
	await cartPage.validateCartItem(productConfig2);
});
