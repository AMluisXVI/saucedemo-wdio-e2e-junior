// Page object de la página de productos.
class InventoryPage {
    // Selectores CSS: el punto (.) busca por clase.
    get title() { return $('.title'); }
    get cartLink() { return $('.shopping_cart_link'); }

    // Añade un producto al carrito.
    // El botón tiene un id hecho con el nombre del producto:
    // "Sauce Labs Backpack" -> "add-to-cart-sauce-labs-backpack"
    // Se busca con [id="..."] y no con #...: así funcionan también nombres con puntos
    // o paréntesis, que en un selector #... tienen otro significado.
    async addToCart(productName) {
        const id = 'add-to-cart-' + productName.toLowerCase().replaceAll(' ', '-');
        await $(`[id="${id}"]`).click();
    }

    // Abre el carrito.
    async openCart() {
        await this.cartLink.click();
    }
}

export default new InventoryPage();
