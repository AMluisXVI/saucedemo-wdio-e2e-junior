import { $, $$ } from '@wdio/globals';

class CartPage {
    path = '/cart.html';

    get items() { return $$('[data-test="inventory-item"]'); }
    get itemName() { return $('[data-test="inventory-item-name"]'); }
    get itemPrice() { return $('[data-test="inventory-item-price"]'); }
    get checkoutButton() { return $('[data-test="checkout"]'); }

    async checkout() {
        await this.checkoutButton.click();
    }
}

export default new CartPage();
