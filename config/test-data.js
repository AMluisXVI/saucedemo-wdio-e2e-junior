import { PASSWORD } from './settings.js';

export const USERS = {
    'standard': 'standard_user',
    'locked out': 'locked_out_user',
};

export const INVALID_LOGINS = {
    'wrong password': { username: USERS.standard, password: 'wrong_password' },
    'empty username': { username: '', password: PASSWORD },
    'empty password': { username: USERS.standard, password: '' },
};

export const PRODUCT = { name: 'Sauce Labs Backpack', price: '$29.99' };

export const CUSTOMER = { firstName: 'John', lastName: 'Doe', postalCode: '12345' };
