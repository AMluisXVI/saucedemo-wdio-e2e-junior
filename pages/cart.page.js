import { $, $$ } from '@wdio/globals';

/**
 * Page object del carrito (/cart.html).
 */
class CartPage {
    /** Ruta de la página (se suma al baseUrl). */
    path = '/cart.html';

    /** Todas las filas de productos del carrito ($$ devuelve una lista). */
    get items() { return $$('[data-test="inventory-item"]'); }
    /** Nombre del producto (en los escenarios el carrito tiene uno solo). */
    get itemName() { return $('[data-test="inventory-item-name"]'); }
    /** Precio del producto, p. ej. "$29.99". */
    get itemPrice() { return $('[data-test="inventory-item-price"]'); }
    /** Botón "Checkout". */
    get checkoutButton() { return $('[data-test="checkout"]'); }

    /**
     * Pasa al formulario del checkout (/checkout-step-one.html).
     * @returns {Promise<void>}
     */
    async checkout() {
        await this.checkoutButton.click();
    }
}

export default new CartPage();
