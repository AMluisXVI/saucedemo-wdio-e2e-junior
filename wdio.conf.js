// Configuración de WebdriverIO: qué navegadores usar, dónde están los tests y qué informes generar.

// Módulo de Node para trabajar con archivos (lo usamos para borrar una carpeta).
import fs from 'node:fs';

export const config = {
    // Los tests corren en esta máquina.
    runner: 'local',
    // Dónde están los tests: todos los .js de la carpeta test.
    specs: ['./test/**/*.js'],
    // Máximo de navegadores abiertos a la vez (2 archivos x 2 navegadores = 4).
    maxInstances: 4,
    // Navegadores: Chrome y Edge. Al haber dos, corren en paralelo.
    capabilities: [
        { browserName: 'chrome' },
        { browserName: 'MicrosoftEdge' },
    ],

    // Dirección de la tienda: así basta con browser.url('/').
    baseUrl: 'https://www.saucedemo.com',
    // Solo mostrar avisos y errores en la terminal.
    logLevel: 'warn',
    // Cuánto esperar (ms) a que aparezca un elemento: 10 segundos.
    waitforTimeout: 10000,

    // Los tests se escriben con Mocha (describe / it).
    framework: 'mocha',
    mochaOpts: {
        // Tiempo máximo de cada test: 60 segundos.
        timeout: 60000,
    },

    // Informes: 'spec' en la terminal y 'allure' guarda los resultados para el informe web.
    reporters: ['spec', ['allure', { outputDir: 'allure-results' }]],

    // Antes de empezar: borra los resultados anteriores para que el informe solo muestre esta ejecución.
    onPrepare: () => fs.rmSync('allure-results', { recursive: true, force: true }),
};
