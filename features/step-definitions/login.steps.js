import { Given, When, Then } from '@wdio/cucumber-framework';
import { browser, expect } from '@wdio/globals';
import LoginPage from '../../pages/login.page.js';
import InventoryPage from '../../pages/inventory.page.js';
import { PASSWORD } from '../../config/settings.js';
import { USERS, INVALID_LOGINS } from '../../config/test-data.js';

Given('I am on the login page', async () => {
    await LoginPage.open();
    await expect(LoginPage.loginButton).toBeDisplayed();
});

Given('I am logged in', async () => {
    await LoginPage.open();
    await LoginPage.login(USERS.standard, PASSWORD);
    await expect(browser).toHaveUrl(expect.stringContaining(InventoryPage.path));
});

When('I log in as the {string} user', async (user) => {
    if (!USERS[user]) throw new Error(`Unknown user "${user}". Use: ${Object.keys(USERS).join(', ')}.`);
    await LoginPage.login(USERS[user], PASSWORD);
});

When('I try to log in with {string}', async (loginCase) => {
    const { username, password } = INVALID_LOGINS[loginCase];
    await LoginPage.login(username, password);
});

Then('I should be on the products page', async () => {
    await expect(browser).toHaveUrl(expect.stringContaining(InventoryPage.path), {
        message: 'A valid user should be taken to the products page',
    });
    await expect(InventoryPage.title).toHaveText(InventoryPage.titleText, {
        message: 'The products page should show its title',
    });
    await expect(LoginPage.error).not.toBeExisting({
        message: 'A valid login must not show an error',
    });
});

Then('I should see the login error {string}', async (message) => {
    await expect(LoginPage.error).toBeDisplayed({
        message: 'A rejected login should show an error message',
    });
    await expect(LoginPage.error).toHaveText(message, {
        message: 'The login error does not explain the right reason',
    });
});

Then('I should stay on the login page', async () => {
    await expect(browser).not.toHaveUrl(expect.stringContaining(InventoryPage.path), {
        message: 'A rejected user must not reach the products page',
    });
    await expect(LoginPage.loginButton).toBeDisplayed({
        message: 'A rejected user should stay on the login form',
    });
});
