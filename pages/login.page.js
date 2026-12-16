import { $, browser } from '@wdio/globals';

class LoginPage {
    get username() { return $('[data-test="username"]'); }
    get password() { return $('[data-test="password"]'); }
    get loginButton() { return $('[data-test="login-button"]'); }
    get error() { return $('[data-test="error"]'); }

    async open() {
        await browser.url('/');
    }

    async login(username, password) {
        if (username) await this.username.setValue(username);
        if (password) await this.password.setValue(password);
        await this.loginButton.click();
    }
}

export default new LoginPage();
