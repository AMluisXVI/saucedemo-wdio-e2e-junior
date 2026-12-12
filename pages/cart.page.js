import { $, $$ } from '@wdio/globals';

// Page object del carrito (/cart.html).
class CartPage {
    // Cada producto del carrito.
    get items() { return $$('[data-test="inventory-item"]'); }
    // Nombre y precio del producto (en los escenarios el carrito tiene uno solo).
    get itemName() { return $('[data-test="inventory-item-name"]'); }
    get itemPrice() { return $('[data-test="inventory-item-price"]'); }
    get checkoutButton() { return $('[data-test="checkout"]'); }

    // Pasa al checkout.
    async checkout() {
        await this.checkoutButton.click();
    }
}

export default new CartPage();
