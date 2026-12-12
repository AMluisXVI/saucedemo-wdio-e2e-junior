/**
 * Step definitions de checkout.feature.
 *
 * Los pasos solo hablan con los page objects (nunca con selectores directos),
 * y después de cada cambio de página comprueban la URL: si algo falla, el error
 * dice en qué pantalla se quedó la prueba.
 */
import { Given, When, Then } from '@wdio/cucumber-framework';
import { browser, expect } from '@wdio/globals';
import InventoryPage from '../../pages/inventory.page.js';
import CartPage from '../../pages/cart.page.js';
import CheckoutPage from '../../pages/checkout.page.js';

// Precondición de los casos de error: deja al usuario en el formulario con un producto.
Given('I am on the checkout form with {string} in the cart', async (product) => {
    await InventoryPage.addToCart(product);
    await InventoryPage.openCart();
    // Saucedemo cambia la URL antes de pintar el carrito: se espera a que el carrito esté
    // en pantalla para no buscar el nombre todavía en la lista de productos.
    await expect(browser).toHaveUrl(expect.stringContaining('/cart.html'));
    await expect(CartPage.checkoutButton).toBeDisplayed();
    await expect(CartPage.itemName).toHaveText(product);
    await CartPage.checkout();
    await expect(browser).toHaveUrl(expect.stringContaining('/checkout-step-one.html'));
});

When('I add {string} to the cart', async (product) => {
    await InventoryPage.addToCart(product);
});

// El contador del carrito muestra cuántos productos hay.
Then('the cart badge should show {string}', async (count) => {
    await expect(InventoryPage.cartBadge).toHaveText(count);
});

When('I open the cart', async () => {
    await InventoryPage.openCart();
    await expect(browser).toHaveUrl(expect.stringContaining('/cart.html'));
    await expect(CartPage.checkoutButton).toBeDisplayed();
});

// El carrito tiene un solo producto, con el nombre y precio esperados.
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

// Resumen del pedido: producto correcto y total sin impuestos.
Then('the order overview should show {string} with {string}', async (product, subtotal) => {
    await expect(browser).toHaveUrl(expect.stringContaining('/checkout-step-two.html'));
    await expect(CheckoutPage.itemName).toHaveText(product);
    await expect(CheckoutPage.subtotal).toHaveText(subtotal);
});

When('I finish the order', async () => {
    await CheckoutPage.finish();
});

// Página final de la compra.
Then('I should see the message {string}', async (message) => {
    await expect(browser).toHaveUrl(expect.stringContaining('/checkout-complete.html'));
    await expect(CheckoutPage.completeHeader).toHaveText(message);
});

// Después de comprar, el carrito queda vacío: el contador desaparece.
Then('the cart should be empty', async () => {
    await expect(InventoryPage.cartBadge).not.toBeExisting();
});

// Formulario incompleto: error exacto y no se avanza al resumen.
Then('I should see the checkout error {string}', async (message) => {
    await expect(CheckoutPage.error).toBeDisplayed();
    await expect(CheckoutPage.error).toHaveText(message);
    // El formulario no avanza al resumen.
    await expect(browser).toHaveUrl(expect.stringContaining('/checkout-step-one.html'));
});
