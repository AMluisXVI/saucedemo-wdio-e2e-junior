import { $ } from '@wdio/globals';
import CartPage from './cart.page.js';

class InventoryPage {
    path = '/inventory.html';
    titleText = 'Products';

    get title() { return $('[data-test="title"]'); }
    get cartLink() { return $('[data-test="shopping-cart-link"]'); }
    get cartBadge() { return $('[data-test="shopping-cart-badge"]'); }

    addToCartButton(productName) {
        const slug = productName.toLowerCase().replaceAll(' ', '-');
        return $(`[data-test="add-to-cart-${slug}"]`);
    }

    async addToCart(productName) {
        await this.addToCartButton(productName).click();
    }

    async openCart() {
        await this.cartLink.click();
        await CartPage.checkoutButton.waitForDisplayed();
    }
}

export default new InventoryPage();
