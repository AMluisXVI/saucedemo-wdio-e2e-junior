/**
 * Todos los valores configurables del proyecto, en un solo lugar.
 * Cada uno se puede cambiar con una variable de entorno sin tocar el código;
 * si la variable no existe se usa el valor por defecto de la derecha.
 *
 * Ejemplo: BASE_URL=https://otra-tienda.com BROWSERS=firefox npm test
 */

/** Dirección de la tienda que se prueba. */
export const BASE_URL = process.env.BASE_URL || 'https://www.saucedemo.com';

/** Contraseña de los usuarios de prueba (saucedemo la publica en su página de login). */
export const PASSWORD = process.env.SAUCE_PASSWORD || 'secret_sauce';

/** Navegadores donde se corre: chrome, firefox, edge (separados por coma). */
export const BROWSERS = (process.env.BROWSERS || 'chrome,firefox,edge')
    .split(',')
    .map((name) => name.trim().toLowerCase())
    .filter(Boolean);

/** true para correr sin ventana (lo usa la CI). */
export const HEADLESS = process.env.HEADLESS === 'true';

/** Expresión de tags de Cucumber, p. ej. "@smoke". Vacío = todos los escenarios. */
export const TAGS = process.env.TAGS || '';

/** Cuánto se espera (ms) a que aparezca un elemento o se cumpla un expect. */
export const WAIT_TIMEOUT = Number(process.env.WAIT_TIMEOUT) || 10000;

/** Tiempo máximo (ms) de cada paso de Cucumber. */
export const STEP_TIMEOUT = Number(process.env.STEP_TIMEOUT) || 60000;

/** Tamaño de la ventana del navegador. */
export const WINDOW = { width: 1280, height: 800 };

/** Carpeta donde Allure guarda los resultados. */
export const ALLURE_RESULTS_DIR = 'allure-results';
