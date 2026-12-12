import { $ } from '@wdio/globals';

// Page object de la página de productos (/inventory.html).
class InventoryPage {
    // Título de la página: "Products".
    get title() { return $('[data-test="title"]'); }
    // Icono del carrito y el número de productos que tiene (badge).
    get cartLink() { return $('[data-test="shopping-cart-link"]'); }
    get cartBadge() { return $('[data-test="shopping-cart-badge"]'); }

    // Botón "Add to cart" de un producto.
    // El data-test se forma con el nombre del producto:
    // "Sauce Labs Backpack" -> "add-to-cart-sauce-labs-backpack"
    addToCartButton(productName) {
        const slug = productName.toLowerCase().replaceAll(' ', '-');
        return $(`[data-test="add-to-cart-${slug}"]`);
    }

    // Añade un producto al carrito.
    async addToCart(productName) {
        await this.addToCartButton(productName).click();
    }

    // Abre el carrito.
    async openCart() {
        await this.cartLink.click();
    }
}

export default new InventoryPage();
