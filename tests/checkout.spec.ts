import { test } from '../fixtures/uiFixture';
import { readTestData } from '../src/utilities/helpers';

const data = readTestData('checkout-data');

test('Checkout flow', async ({
	homePage,
	categoryPage,
	productPage,
	productCustomizationPage,
	cartPage,
}) => {
	await homePage.clickHeaderNavigationLink(data.navLink);
	await categoryPage.clickCategoryItem(data.category.main, data.category.sub);
	await productPage.clickProduct(data.product);

	await productCustomizationPage.selectSkuOptions(data.selectionsConfig);

	const productConfig = await productCustomizationPage.getProductConfig();

	await productCustomizationPage.clickOrderWithMyOwnDesignButton();
	await cartPage.validateCartItem(productConfig);
});
