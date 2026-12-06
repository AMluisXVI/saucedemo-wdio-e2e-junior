// UC-1: compra completa de un producto.
import LoginPage from '../pages/login.page.js';
import InventoryPage from '../pages/inventory.page.js';
import CartPage from '../pages/cart.page.js';
import CheckoutPage from '../pages/checkout.page.js';

// Producto a comprar (parametrizado): para probar otro, cambia este valor.
const product = 'Sauce Labs Backpack';

// describe agrupa tests; it es un test.
describe('UC-1 Checkout flow', () => {
    it(`should buy "${product}"`, async () => {
        // 1. Login con standard_user.
        await LoginPage.open();
        await LoginPage.login('standard_user', 'secret_sauce');

        // 2. Añadir el producto y abrir el carrito.
        await InventoryPage.addToCart(product);
        await InventoryPage.openCart();
        // 3. Comprobar que el producto está en el carrito.
        await expect(CartPage.itemName).toHaveText(product);

        // 4. Checkout: llenar el formulario y terminar la compra.
        await CartPage.checkout();
        await CheckoutPage.fillInformation('John', 'Doe', '12345');
        await CheckoutPage.finish();

        // 5. Comprobar el mensaje final.
        await expect(CheckoutPage.completeHeader).toHaveText('Thank you for your order!');
    });
});
