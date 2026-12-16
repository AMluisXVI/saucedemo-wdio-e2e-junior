export const BASE_URL = process.env.BASE_URL || 'https://www.saucedemo.com';

export const PASSWORD = process.env.SAUCE_PASSWORD || 'secret_sauce';

export const HEADLESS = process.env.HEADLESS === 'true';

export const TAGS = process.env.TAGS || '';

export const WAIT_TIMEOUT = Number(process.env.WAIT_TIMEOUT) || 10000;

export const STEP_TIMEOUT = Number(process.env.STEP_TIMEOUT) || 60000;

export const WINDOW = { width: 1280, height: 800 };

export const ALLURE_RESULTS_DIR = 'allure-results';
