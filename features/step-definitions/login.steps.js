/**
 * Step definitions de login.feature.
 *
 * Cada frase de un .feature se conecta aquí con el código que la ejecuta:
 *   Given -> precondición (dónde estoy)
 *   When  -> acción del usuario
 *   Then  -> resultado esperado: aquí van las aserciones (expect)
 *
 * {string} toma el texto entre comillas del paso y lo pasa como parámetro;
 * "" llega como texto vacío. Así una sola definición sirve para muchos escenarios.
 *
 * Las aserciones llevan { message }: un texto propio que sale antes del error
 * de WebdriverIO y explica qué regla del negocio no se cumplió.
 *
 * Los expect de WebdriverIO esperan solos (hasta waitforTimeout) a que se cumplan,
 * por eso no hace falta ningún pause() ni espera manual.
 */
import { Given, When, Then } from '@wdio/cucumber-framework';
import { browser, expect } from '@wdio/globals';
import LoginPage from '../../pages/login.page.js';
import InventoryPage from '../../pages/inventory.page.js';
import { PASSWORD } from '../../config/settings.js';

// Abre el login y comprueba que cargó.
Given('I am on the login page', async () => {
    await LoginPage.open();
    await expect(LoginPage.loginButton).toBeDisplayed();
});

// Atajo para otras features: entra con la contraseña correcta y comprueba que llegó a productos.
// Lo usa checkout.feature en su Background.
Given('I am logged in as {string}', async (username) => {
    await LoginPage.open();
    await LoginPage.login(username, PASSWORD);
    await expect(browser).toHaveUrl(expect.stringContaining(InventoryPage.path));
});

// Solo la acción; el resultado lo comprueba el Then siguiente.
// La contraseña válida viene de config/settings.js, no del .feature.
When('I log in as {string} with the valid password', async (username) => {
    await LoginPage.login(username, PASSWORD);
});

// Para los casos de error: la contraseña (incorrecta o vacía) viene del .feature.
When('I log in as {string} with password {string}', async (username, password) => {
    await LoginPage.login(username, password);
});

// Login correcto: URL de productos, título "Products" y ningún error.
Then('I should be on the products page', async () => {
    await expect(browser).toHaveUrl(expect.stringContaining(InventoryPage.path), {
        message: 'A valid user should be taken to the products page',
    });
    await expect(InventoryPage.title).toHaveText('Products', {
        message: 'The products page should have the title "Products"',
    });
    await expect(LoginPage.error).not.toBeExisting({
        message: 'A valid login must not show an error',
    });
});

// Login rechazado: el mensaje de error se ve y es exactamente el esperado.
Then('I should see the login error {string}', async (message) => {
    await expect(LoginPage.error).toBeDisplayed({
        message: 'A rejected login should show an error message',
    });
    await expect(LoginPage.error).toHaveText(message, {
        message: 'The login error does not explain the right reason',
    });
});

// Login rechazado: no se navega a productos y el botón Login sigue ahí.
Then('I should stay on the login page', async () => {
    await expect(browser).not.toHaveUrl(expect.stringContaining(InventoryPage.path), {
        message: 'A rejected user must not reach the products page',
    });
    await expect(LoginPage.loginButton).toBeDisplayed({
        message: 'A rejected user should stay on the login form',
    });
});
