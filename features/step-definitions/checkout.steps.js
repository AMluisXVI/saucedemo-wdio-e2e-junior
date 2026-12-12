// Pasos (Given / When / Then) de checkout.feature.
import { Given, When, Then } from '@wdio/cucumber-framework';
import { browser, expect } from '@wdio/globals';
import InventoryPage from '../../pages/inventory.page.js';
import CartPage from '../../pages/cart.page.js';
import CheckoutPage from '../../pages/checkout.page.js';

Given('I am on the checkout form with {string} in the cart', async (product) => {
    await InventoryPage.addToCart(product);
    await InventoryPage.openCart();
    // Primero se espera a estar en el carrito: así el nombre no se busca aún en la lista de productos.
    await expect(browser).toHaveUrl(expect.stringContaining('/cart.html'));
    await expect(CartPage.itemName).toHaveText(product);
    await CartPage.checkout();
    await expect(browser).toHaveUrl(expect.stringContaining('/checkout-step-one.html'));
});

When('I add {string} to the cart', async (product) => {
    await InventoryPage.addToCart(product);
});

Then('the cart badge should show {string}', async (count) => {
    await expect(InventoryPage.cartBadge).toHaveText(count);
});

When('I open the cart', async () => {
    await InventoryPage.openCart();
    await expect(browser).toHaveUrl(expect.stringContaining('/cart.html'));
});

Then('the cart should contain only {string} with price {string}', async (product, price) => {
    await expect(CartPage.items).toBeElementsArrayOfSize(1);
    await expect(CartPage.itemName).toHaveText(product);
    await expect(CartPage.itemPrice).toHaveText(price);
});

When('I proceed to checkout', async () => {
    await CartPage.checkout();
    await expect(browser).toHaveUrl(expect.stringContaining('/checkout-step-one.html'));
});

When('I fill in first name {string}, last name {string} and postal code {string}',
    async (firstName, lastName, postalCode) => {
        await CheckoutPage.fillInformation(firstName, lastName, postalCode);
    });

Then('the order overview should show {string} with {string}', async (product, subtotal) => {
    await expect(browser).toHaveUrl(expect.stringContaining('/checkout-step-two.html'));
    await expect(CheckoutPage.itemName).toHaveText(product);
    await expect(CheckoutPage.subtotal).toHaveText(subtotal);
});

When('I finish the order', async () => {
    await CheckoutPage.finish();
});

Then('I should see the message {string}', async (message) => {
    await expect(browser).toHaveUrl(expect.stringContaining('/checkout-complete.html'));
    await expect(CheckoutPage.completeHeader).toHaveText(message);
});

Then('the cart should be empty', async () => {
    await expect(InventoryPage.cartBadge).not.toBeExisting();
});

Then('I should see the checkout error {string}', async (message) => {
    await expect(CheckoutPage.error).toBeDisplayed();
    await expect(CheckoutPage.error).toHaveText(message);
    // El formulario no avanza al resumen.
    await expect(browser).toHaveUrl(expect.stringContaining('/checkout-step-one.html'));
});
