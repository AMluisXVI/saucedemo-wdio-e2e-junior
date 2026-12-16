import { Given, When, Then } from '@wdio/cucumber-framework';
import { browser, expect } from '@wdio/globals';
import InventoryPage from '../../pages/inventory.page.js';
import CartPage from '../../pages/cart.page.js';
import CheckoutPage from '../../pages/checkout.page.js';
import { PRODUCT, CUSTOMER } from '../../config/test-data.js';

async function goToCheckoutForm() {
    await InventoryPage.addToCart(PRODUCT.name);
    await InventoryPage.openCart();
    await expect(CartPage.itemName).toHaveText(PRODUCT.name);
    await CartPage.checkout();
    await expect(browser).toHaveUrl(expect.stringContaining(CheckoutPage.paths.information));
}

Given('I have the product in the cart', async () => {
    await InventoryPage.addToCart(PRODUCT.name);
    await expect(InventoryPage.cartBadge).toBeDisplayed();
});

Given('I am on the checkout form', async () => {
    await goToCheckoutForm();
});

Given('I am on the order overview', async () => {
    await goToCheckoutForm();
    await CheckoutPage.fillInformation(CUSTOMER);
    await expect(browser).toHaveUrl(expect.stringContaining(CheckoutPage.paths.overview));
});

When('I add the product to the cart', async () => {
    await InventoryPage.addToCart(PRODUCT.name);
});

When('I open the cart', async () => {
    await InventoryPage.openCart();
    await expect(browser).toHaveUrl(expect.stringContaining(CartPage.path));
});

When('I fill in all the customer details', async () => {
    await CheckoutPage.fillInformation(CUSTOMER);
});

When('I fill in the customer details without {string}', async (field) => {
    await CheckoutPage.fillInformation({ ...CUSTOMER, [field]: '' });
});

When('I finish the order', async () => {
    await CheckoutPage.finish();
});

Then('the cart badge should show {string}', async (count) => {
    await expect(InventoryPage.cartBadge).toHaveText(count, {
        message: `The cart badge should count ${count} product(s)`,
    });
});

Then('the cart should contain only that product with its price', async () => {
    await expect(CartPage.items).toBeElementsArrayOfSize(1, {
        message: 'The cart should contain exactly one product',
    });
    await expect(CartPage.itemName).toHaveText(PRODUCT.name, {
        message: 'The cart shows a different product than the one added',
    });
    await expect(CartPage.itemPrice).toHaveText(PRODUCT.price, {
        message: `The price of "${PRODUCT.name}" in the cart is wrong`,
    });
});

Then('the order overview should show the product and the item total', async () => {
    await expect(browser).toHaveUrl(expect.stringContaining(CheckoutPage.paths.overview), {
        message: 'A complete form should lead to the order overview',
    });
    await expect(CheckoutPage.itemName).toHaveText(PRODUCT.name, {
        message: 'The order overview shows a different product',
    });
    await expect(CheckoutPage.subtotal).toHaveText(`Item total: ${PRODUCT.price}`, {
        message: 'The item total of the order is wrong',
    });
});

Then('I should see the message {string}', async (message) => {
    await expect(browser).toHaveUrl(expect.stringContaining(CheckoutPage.paths.complete), {
        message: 'Finishing the order should open the confirmation page',
    });
    await expect(CheckoutPage.completeHeader).toHaveText(message, {
        message: 'The order confirmation message is wrong',
    });
});

Then('the cart should be empty', async () => {
    await expect(InventoryPage.cartBadge).not.toBeExisting({
        message: 'The cart should be empty after the order',
    });
});

Then('I should see the checkout error {string}', async (message) => {
    await expect(CheckoutPage.error).toHaveText(message, {
        message: 'The checkout form should explain which field is missing',
    });
    await expect(browser).toHaveUrl(expect.stringContaining(CheckoutPage.paths.information), {
        message: 'An incomplete form must not move on to the order overview',
    });
});
