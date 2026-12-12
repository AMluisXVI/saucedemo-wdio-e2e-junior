import { $, browser } from '@wdio/globals';

// Page object de la página de login.
// Todos los localizadores usan el atributo data-test: saucedemo lo pone a propósito
// para las pruebas y no cambia aunque cambien los estilos (clases) o el diseño.
class LoginPage {
    get username() { return $('[data-test="username"]'); }
    get password() { return $('[data-test="password"]'); }
    get loginButton() { return $('[data-test="login-button"]'); }
    // Mensaje de error ("Epic sadface: ...").
    get error() { return $('[data-test="error"]'); }

    // Abre la página de login (baseUrl + '/').
    async open() {
        await browser.url('/');
    }

    // Escribe usuario y contraseña y pulsa Login.
    // Un valor vacío deja el campo vacío (sirve para probar "Username is required").
    async login(username, password) {
        if (username) await this.username.setValue(username);
        if (password) await this.password.setValue(password);
        await this.loginButton.click();
    }
}

// Exporta un objeto ya creado para usarlo directamente en los steps.
export default new LoginPage();
