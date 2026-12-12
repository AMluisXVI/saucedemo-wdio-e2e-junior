/**
 * Step definitions de checkout.feature.
 *
 * Los pasos solo hablan con los page objects (nunca con selectores directos),
 * y después de cada cambio de página comprueban la URL: si algo falla, el error
 * dice en qué pantalla se quedó la prueba.
 *
 * Las aserciones clave llevan { message }: ese texto sale antes del error de
 * WebdriverIO y explica con palabras de negocio qué regla no se cumplió.
 */
import { Given, When, Then } from '@wdio/cucumber-framework';
import { browser, expect } from '@wdio/globals';
import InventoryPage from '../../pages/inventory.page.js';
import CartPage from '../../pages/cart.page.js';
import CheckoutPage from '../../pages/checkout.page.js';

// Cliente que se usa cuando el escenario solo necesita llegar al resumen del pedido.
const CUSTOMER = { firstName: 'John', lastName: 'Doe', postalCode: '12345' };

/**
 * Añade un producto, abre el carrito y pasa al formulario del checkout.
 * Lo comparten dos Given para no repetir los mismos pasos.
 * @param {string} product nombre visible del producto
 * @returns {Promise<void>}
 */
async function goToCheckoutForm(product) {
    await InventoryPage.addToCart(product);
    await InventoryPage.openCart();
    await expect(CartPage.itemName).toHaveText(product);
    await CartPage.checkout();
    await expect(browser).toHaveUrl(expect.stringContaining(CheckoutPage.paths.information));
}

// ---------- Given: precondiciones ----------

Given('I have {string} in the cart', async (product) => {
    await InventoryPage.addToCart(product);
    await expect(InventoryPage.cartBadge).toBeDisplayed();
});

Given('I am on the checkout form with {string} in the cart', async (product) => {
    await goToCheckoutForm(product);
});

Given('I am on the order overview with {string}', async (product) => {
    await goToCheckoutForm(product);
    await CheckoutPage.fillInformation(CUSTOMER.firstName, CUSTOMER.lastName, CUSTOMER.postalCode);
    await expect(browser).toHaveUrl(expect.stringContaining(CheckoutPage.paths.overview));
});

// ---------- When: acciones ----------

When('I add {string} to the cart', async (product) => {
    await InventoryPage.addToCart(product);
});

When('I open the cart', async () => {
    await InventoryPage.openCart();
    await expect(browser).toHaveUrl(expect.stringContaining(CartPage.path));
});

When('I fill in first name {string}, last name {string} and postal code {string}',
    async (firstName, lastName, postalCode) => {
        await CheckoutPage.fillInformation(firstName, lastName, postalCode);
    });

When('I finish the order', async () => {
    await CheckoutPage.finish();
});

// ---------- Then: resultados esperados ----------

// El contador del carrito muestra cuántos productos hay.
Then('the cart badge should show {string}', async (count) => {
    await expect(InventoryPage.cartBadge).toHaveText(count, {
        message: `The cart badge should count ${count} product(s)`,
    });
});

// El carrito tiene un solo producto, con el nombre y precio esperados.
Then('the cart should contain only {string} with price {string}', async (product, price) => {
    await expect(CartPage.items).toBeElementsArrayOfSize(1, {
        message: 'The cart should contain exactly one product',
    });
    await expect(CartPage.itemName).toHaveText(product, {
        message: 'The cart shows a different product than the one added',
    });
    await expect(CartPage.itemPrice).toHaveText(price, {
        message: `The price of "${product}" in the cart is wrong`,
    });
});

// Resumen del pedido: producto correcto y total sin impuestos.
Then('the order overview should show {string} with {string}', async (product, subtotal) => {
    await expect(browser).toHaveUrl(expect.stringContaining(CheckoutPage.paths.overview), {
        message: 'A complete form should lead to the order overview',
    });
    await expect(CheckoutPage.itemName).toHaveText(product, {
        message: 'The order overview shows a different product',
    });
    await expect(CheckoutPage.subtotal).toHaveText(subtotal, {
        message: 'The item total of the order is wrong',
    });
});

// Página final de la compra.
Then('I should see the message {string}', async (message) => {
    await expect(browser).toHaveUrl(expect.stringContaining(CheckoutPage.paths.complete), {
        message: 'Finishing the order should open the confirmation page',
    });
    await expect(CheckoutPage.completeHeader).toHaveText(message, {
        message: 'The order confirmation message is wrong',
    });
});

// Después de comprar, el carrito queda vacío: el contador desaparece.
Then('the cart should be empty', async () => {
    await expect(InventoryPage.cartBadge).not.toBeExisting({
        message: 'The cart should be empty after the order',
    });
});

// Formulario incompleto: error exacto y no se avanza al resumen.
Then('I should see the checkout error {string}', async (message) => {
    await expect(CheckoutPage.error).toHaveText(message, {
        message: 'The checkout form should explain which field is missing',
    });
    await expect(browser).toHaveUrl(expect.stringContaining(CheckoutPage.paths.information), {
        message: 'An incomplete form must not move on to the order overview',
    });
});
