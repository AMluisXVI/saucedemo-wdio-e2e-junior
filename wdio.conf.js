// Configuración de WebdriverIO: navegadores, features de Cucumber, tiempos de espera e informes.
// Los valores que se pueden cambiar (URL, navegadores, tiempos...) están en config/settings.js.
import fs from 'node:fs';
import { browser } from '@wdio/globals';
import {
    BASE_URL, BROWSERS, HEADLESS, TAGS, WAIT_TIMEOUT, STEP_TIMEOUT, WINDOW, ALLURE_RESULTS_DIR,
} from './config/settings.js';

// Desactiva el aviso "contraseña filtrada" de Chrome/Edge, que puede tapar la página de saucedemo.
const chromiumPrefs = {
    credentials_enable_service: false,
    'profile.password_manager_enabled': false,
    'profile.password_manager_leak_detection': false,
};
const chromiumArgs = [
    `--window-size=${WINDOW.width},${WINDOW.height}`,
    ...(HEADLESS ? ['--headless=new'] : []),
    // En la CI (contenedor Linux) Edge no arranca con el sandbox ni con /dev/shm pequeño.
    ...(process.env.CI ? ['--no-sandbox', '--disable-dev-shm-usage'] : []),
];

// Una "capability" por navegador. WebdriverIO descarga solo el driver que haga falta.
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

// Si el nombre no existe se para enseguida con un mensaje claro, en vez de fallar más tarde.
const unknown = BROWSERS.filter((name) => !browserCapabilities[name]);
if (unknown.length > 0) {
    throw new Error(
        `Unknown browser(s) in BROWSERS: ${unknown.join(', ')}. ` +
        `Use: ${Object.keys(browserCapabilities).join(', ')}.`,
    );
}

export const config = {
    runner: 'local',

    // Escenarios BDD (Gherkin) y sus pasos.
    specs: ['./features/**/*.feature'],
    // Cada .feature corre en cada navegador; hasta 6 sesiones a la vez (2 features x 3 navegadores).
    maxInstances: 6,
    capabilities: BROWSERS.map((name) => browserCapabilities[name]),

    // Dirección de la tienda: así basta con browser.url('/').
    baseUrl: BASE_URL,
    logLevel: 'warn',
    // Cuánto esperar (ms) a que aparezca un elemento o se cumpla un expect.
    waitforTimeout: WAIT_TIMEOUT,

    framework: 'cucumber',
    cucumberOpts: {
        require: ['./features/step-definitions/**/*.js'],
        // Tiempo máximo de cada paso.
        timeout: STEP_TIMEOUT,
        tags: TAGS,
        // Un paso definido dos veces hace fallar el escenario.
        // (Un paso sin definir ya falla por defecto.)
        failAmbiguousDefinitions: true,
    },

    // 'spec' en la terminal y 'allure' guarda los resultados para el informe web.
    reporters: [
        'spec',
        ['allure', {
            outputDir: ALLURE_RESULTS_DIR,
            useCucumberStepReporter: true,
            disableWebdriverStepsReporting: true,
        }],
    ],

    // Antes de empezar: borra los resultados anteriores para que el informe solo muestre esta ejecución.
    onPrepare: () => fs.rmSync(ALLURE_RESULTS_DIR, { recursive: true, force: true }),

    // Si un paso falla: guarda una captura; Allure la adjunta al paso que falló.
    afterStep: async (step, scenario, result) => {
        if (!result.passed) {
            await browser.takeScreenshot();
        }
    },

    // Al terminar cada escenario: borra cookies (sesión) y localStorage (carrito)
    // para que el siguiente escenario empiece desde cero en la misma ventana.
    afterScenario: async () => {
        await browser.deleteAllCookies();
        await browser.execute(() => {
            try {
                window.localStorage.clear();
            } catch {
                // La página no es de saucedemo (p. ej. about:blank): no hay nada que borrar.
            }
        });
    },
};
