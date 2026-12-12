import { $, browser } from '@wdio/globals';

/**
 * Page object de la página de login (https://www.saucedemo.com/).
 *
 * Un page object guarda en un solo lugar los localizadores y las acciones de una página.
 * Si la página cambia, solo se corrige este archivo y no cada paso que la usa.
 *
 * Todos los localizadores usan el atributo data-test: saucedemo lo pone a propósito
 * para las pruebas y no cambia aunque cambien los estilos (clases) o el diseño.
 * Cada localizador es un getter (get): se busca el elemento en el momento de usarlo,
 * así nunca se guarda un elemento viejo de una página anterior.
 */
class LoginPage {
    /** Campo "Username". */
    get username() { return $('[data-test="username"]'); }
    /** Campo "Password". */
    get password() { return $('[data-test="password"]'); }
    /** Botón "Login". */
    get loginButton() { return $('[data-test="login-button"]'); }
    /** Mensaje de error, p. ej. "Epic sadface: Username is required". */
    get error() { return $('[data-test="error"]'); }

    /**
     * Abre la página de login. La URL es relativa: se suma al baseUrl de wdio.conf.js.
     * @returns {Promise<void>}
     */
    async open() {
        await browser.url('/');
    }

    /**
     * Escribe usuario y contraseña y pulsa Login.
     * Un valor vacío deja el campo sin tocar (sirve para probar "Username is required").
     * @param {string} username nombre de usuario, p. ej. "standard_user"
     * @param {string} password contraseña, p. ej. "secret_sauce"
     * @returns {Promise<void>}
     */
    async login(username, password) {
        if (username) await this.username.setValue(username);
        if (password) await this.password.setValue(password);
        await this.loginButton.click();
    }
}

// Exporta un objeto ya creado (una sola instancia) para usarlo directamente en los steps.
export default new LoginPage();
