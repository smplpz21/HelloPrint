import { test } from '../../fixtures/uiFixture';
import { readTestData } from '../../src/utilities/helpers';

let productConfig: any;

test('Checkout flow', async ({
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

	await test.step('Customize product and add to cart', async () => {
		await productCustomizationPage.selectSkuOptions(data.selectionsConfig);
		productConfig = await productCustomizationPage.getProductConfig();
		await productCustomizationPage.clickOrderWithMyOwnDesignButton();
	});

	await test.step('Verify cart item details and total article price', async () => {
		await cartPage.validateCartItem(productConfig);
		await cartPage.expectTotalArticlesToMatchItemSum();
	});
});
