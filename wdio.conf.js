import fs from 'node:fs';
import { browser } from '@wdio/globals';
import {
    BASE_URL, HEADLESS, TAGS, WAIT_TIMEOUT, STEP_TIMEOUT, WINDOW, ALLURE_RESULTS_DIR,
} from './config/settings.js';

const chromiumPrefs = {
    credentials_enable_service: false,
    'profile.password_manager_enabled': false,
    'profile.password_manager_leak_detection': false,
};
const chromiumArgs = [
    `--window-size=${WINDOW.width},${WINDOW.height}`,
    ...(HEADLESS ? ['--headless=new'] : []),
    ...(process.env.CI ? ['--no-sandbox', '--disable-dev-shm-usage'] : []),
];

const browserCapabilities = {
    chrome: {
        browserName: 'chrome',
        'goog:chromeOptions': { args: chromiumArgs, prefs: chromiumPrefs },
    },
    firefox: {
        browserName: 'firefox',
        'moz:firefoxOptions': {
            args: [`-width=${WINDOW.width}`, `-height=${WINDOW.height}`, ...(HEADLESS ? ['-headless'] : [])],
        },
    },
    edge: {
        browserName: 'MicrosoftEdge',
        'ms:edgeOptions': { args: chromiumArgs, prefs: chromiumPrefs },
    },
};

const BROWSERS = (process.env.BROWSERS || 'chrome,firefox,edge')
    .split(',')
    .map((name) => name.trim().toLowerCase())
    .filter(Boolean);

const unknown = BROWSERS.filter((name) => !browserCapabilities[name]);
if (unknown.length > 0) {
    throw new Error(
        `Unknown browser(s) in BROWSERS: ${unknown.join(', ')}. ` +
        `Use: ${Object.keys(browserCapabilities).join(', ')}.`,
    );
}

export const config = {
    runner: 'local',

    specs: ['./features/**/*.feature'],
    maxInstances: 6,
    capabilities: BROWSERS.map((name) => browserCapabilities[name]),

    baseUrl: BASE_URL,
    logLevel: 'warn',
    waitforTimeout: WAIT_TIMEOUT,

    framework: 'cucumber',
    cucumberOpts: {
        require: ['./features/step-definitions/**/*.js'],
        timeout: STEP_TIMEOUT,
        tags: TAGS,
        failAmbiguousDefinitions: true,
    },

    reporters: [
        'spec',
        ['allure', {
            outputDir: ALLURE_RESULTS_DIR,
            useCucumberStepReporter: true,
            disableWebdriverStepsReporting: true,
        }],
    ],

    onPrepare: () => fs.rmSync(ALLURE_RESULTS_DIR, { recursive: true, force: true }),

    before: async () => {
        if (!HEADLESS) {
            await browser.maximizeWindow();
        }
    },

    afterStep: async (step, scenario, result) => {
        if (!result.passed) {
            await browser.takeScreenshot();
        }
    },

    afterScenario: async () => {
        await browser.deleteAllCookies();
        await browser.execute(() => {
            try {
                window.localStorage.clear();
            } catch {
            }
        });
    },

    onComplete: (exitCode, wdioConfig, capabilities, results) => {
        if (results.passed + results.failed === 0) {
            throw new Error(`No scenario ran. Check TAGS ("${TAGS}").`);
        }
    },
};
