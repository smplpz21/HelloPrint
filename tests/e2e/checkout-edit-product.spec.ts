import { test } from '../../fixtures/uiFixture';
import { readTestData } from '../../src/utilities/helpers';

let productConfig: any;
let productConfigUpdated: any;

test('Checkout - Update product', async ({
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

	await test.step('Edit product from cart and update details', async () => {
		await cartPage.clickEdit(data.product);
		await productCustomizationPage.selectSkuOptions(data.selectionsConfig);
		productConfigUpdated = await productCustomizationPage.getProductConfig();
		await productCustomizationPage.clickOrderWithMyOwnDesignButton();
	});

	await test.step('Verify updated cart item details and total article price', async () => {
		await cartPage.validateCartItem(productConfigUpdated);
		await cartPage.expectTotalArticlesToMatchItemSum();
	});
});
