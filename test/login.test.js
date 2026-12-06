// UC-2: login con varios usuarios (data provider).
import LoginPage from '../pages/login.page.js';
import InventoryPage from '../pages/inventory.page.js';

// Data provider: la lista de usuarios a probar.
// error es null si el usuario debe entrar, o el mensaje esperado si debe fallar.
const users = [
    { username: 'standard_user', error: null },
    { username: 'locked_out_user', error: 'Epic sadface: Sorry, this user has been locked out.' },
];

describe('UC-2 Data driven login', () => {
    // Se crea un test (it) por cada usuario de la lista.
    users.forEach(({ username, error }) => {
        it(`login with ${username}`, async () => {
            await LoginPage.open();
            await LoginPage.login(username, 'secret_sauce');

            if (error) {
                // Usuario bloqueado: debe salir el mensaje de error exacto.
                await expect(LoginPage.error).toHaveText(error);
            } else {
                // Usuario normal: debe llegar a la página de productos.
                await expect(InventoryPage.title).toHaveText('Products');
            }
        });
    });
});
