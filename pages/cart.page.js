// Page object del carrito.
class CartPage {
    // Nombre del producto que está en el carrito.
    get itemName() { return $('.inventory_item_name'); }
    // Botón para pasar a pagar.
    get checkoutButton() { return $('#checkout'); }

    // Pasa al checkout.
    async checkout() {
        await this.checkoutButton.click();
    }
}

export default new CartPage();
