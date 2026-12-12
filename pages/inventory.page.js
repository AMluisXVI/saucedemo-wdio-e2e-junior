import { $ } from '@wdio/globals';

/**
 * Page object de la página de productos (/inventory.html).
 * Aquí se añaden productos al carrito y se ve el contador del carrito (badge).
 */
class InventoryPage {
    /** Título de la página: "Products". */
    get title() { return $('[data-test="title"]'); }
    /** Icono del carrito (lleva a /cart.html). */
    get cartLink() { return $('[data-test="shopping-cart-link"]'); }
    /** Número rojo sobre el carrito; no existe cuando el carrito está vacío. */
    get cartBadge() { return $('[data-test="shopping-cart-badge"]'); }

    /**
     * Botón "Add to cart" de un producto.
     * El data-test se forma con el nombre del producto en minúsculas y con guiones:
     * "Sauce Labs Backpack" -> "add-to-cart-sauce-labs-backpack".
     * Así un solo método sirve para cualquier producto (localizador dinámico).
     * @param {string} productName nombre visible del producto
     * @returns {ChainablePromiseElement} el botón del producto
     */
    addToCartButton(productName) {
        const slug = productName.toLowerCase().replaceAll(' ', '-');
        return $(`[data-test="add-to-cart-${slug}"]`);
    }

    /**
     * Añade un producto al carrito.
     * @param {string} productName nombre visible del producto
     * @returns {Promise<void>}
     */
    async addToCart(productName) {
        await this.addToCartButton(productName).click();
    }

    /**
     * Abre el carrito.
     * @returns {Promise<void>}
     */
    async openCart() {
        await this.cartLink.click();
    }
}

export default new InventoryPage();
