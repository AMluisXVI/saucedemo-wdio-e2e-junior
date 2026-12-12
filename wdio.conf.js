// Configuración de WebdriverIO: navegadores, features de Cucumber, tiempos de espera e informes.
//
// Variables de entorno (todas opcionales):
//   BROWSERS  navegadores separados por coma: chrome, firefox, edge   (por defecto: los tres)
//   HEADLESS  "true" para correr sin ventana (lo usa la CI)            (por defecto: false)
//   TAGS      expresión de tags de Cucumber, p. ej. "@smoke"           (por defecto: todos)
import fs from 'node:fs';
import { browser } from '@wdio/globals';

const headless = process.env.HEADLESS === 'true';
const requestedBrowsers = (process.env.BROWSERS || 'chrome,firefox,edge')
    .split(',')
    .map((name) => name.trim().toLowerCase())
    .filter(Boolean);

// Desactiva el aviso "contraseña filtrada" de Chrome/Edge, que puede tapar la página de saucedemo.
const chromiumPrefs = {
    credentials_enable_service: false,
    'profile.password_manager_enabled': false,
    'profile.password_manager_leak_detection': false,
};
const chromiumArgs = [
    '--window-size=1280,800',
    '--disable-search-engine-choice-screen',
    ...(headless ? ['--headless=new', '--disable-gpu'] : []),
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
            args: ['-width=1280', '-height=800', ...(headless ? ['-headless'] : [])],
        },
    },
    edge: {
        browserName: 'MicrosoftEdge',
        'ms:edgeOptions': { args: chromiumArgs, prefs: chromiumPrefs },
    },
};

// Si el nombre no existe se para enseguida con un mensaje claro, en vez de fallar más tarde.
const unknown = requestedBrowsers.filter((name) => !browserCapabilities[name]);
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
    capabilities: requestedBrowsers.map((name) => browserCapabilities[name]),

    // Dirección de la tienda: así basta con browser.url('/').
    baseUrl: 'https://www.saucedemo.com',
    logLevel: 'warn',
    // Cuánto esperar (ms) a que aparezca un elemento o se cumpla un expect.
    waitforTimeout: 10000,
    // Reintentos al abrir la sesión del navegador (fallos de red o del driver).
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    // Si un .feature falla por algo pasajero (red), se repite una vez entero.
    specFileRetries: 1,
    specFileRetriesDeferred: true,

    framework: 'cucumber',
    cucumberOpts: {
        require: ['./features/step-definitions/**/*.js'],
        // Tiempo máximo de cada paso.
        timeout: 60000,
        tags: process.env.TAGS || '',
        // Un paso sin definir o definido dos veces hace fallar el escenario (no se ignora).
        strict: true,
        ignoreUndefinedDefinitions: false,
        failAmbiguousDefinitions: true,
    },

    // 'spec' en la terminal y 'allure' guarda los resultados para el informe web.
    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            useCucumberStepReporter: true,
            disableWebdriverStepsReporting: true,
        }],
    ],

    // Antes de empezar: borra los resultados anteriores para que el informe solo muestre esta ejecución.
    onPrepare: () => fs.rmSync('allure-results', { recursive: true, force: true }),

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
