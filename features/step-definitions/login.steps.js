// Pasos (Given / When / Then) de login.feature.
// {string} toma el texto entre comillas del paso; "" llega como texto vacío.
import { Given, When, Then } from '@wdio/cucumber-framework';
import { browser, expect } from '@wdio/globals';
import LoginPage from '../../pages/login.page.js';
import InventoryPage from '../../pages/inventory.page.js';

Given('I am on the login page', async () => {
    await LoginPage.open();
    await expect(LoginPage.loginButton).toBeDisplayed();
});

// También lo usa checkout.feature como precondición (Background).
Given('I am logged in as {string}', async (username) => {
    await LoginPage.open();
    await LoginPage.login(username, 'secret_sauce');
    await expect(browser).toHaveUrl(expect.stringContaining('/inventory.html'));
});

When('I log in as {string} with password {string}', async (username, password) => {
    await LoginPage.login(username, password);
});

Then('I should be on the products page', async () => {
    await expect(browser).toHaveUrl(expect.stringContaining('/inventory.html'));
    await expect(InventoryPage.title).toHaveText('Products');
    await expect(LoginPage.error).not.toBeExisting();
});

Then('I should see the login error {string}', async (message) => {
    await expect(LoginPage.error).toBeDisplayed();
    await expect(LoginPage.error).toHaveText(message);
});

Then('I should stay on the login page', async () => {
    await expect(browser).not.toHaveUrl(expect.stringContaining('/inventory.html'));
    await expect(LoginPage.loginButton).toBeDisplayed();
});
