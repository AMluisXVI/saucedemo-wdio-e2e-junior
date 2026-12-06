// Page object de la página de login.
class LoginPage {
    // Selectores CSS: # busca por id.
    get username() { return $('#user-name'); }
    get password() { return $('#password'); }
    get loginButton() { return $('#login-button'); }
    // El mensaje de error no tiene id, así que se busca por su atributo data-test.
    get error() { return $('[data-test="error"]'); }

    // Abre la página de login.
    async open() {
        await browser.url('/');
    }

    // Escribe usuario y contraseña y pulsa Login.
    async login(username, password) {
        await this.username.setValue(username);
        await this.password.setValue(password);
        await this.loginButton.click();
    }
}

// Exporta un objeto ya creado para usarlo directamente en los tests.
export default new LoginPage();
