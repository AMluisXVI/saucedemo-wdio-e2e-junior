// Reglas de estilo y errores comunes de JavaScript (npm run lint).
import js from '@eslint/js';
import globals from 'globals';

export default [
    { ignores: ['node_modules/', 'allure-results/', 'allure-report/'] },
    js.configs.recommended,
    {
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: globals.node,
        },
        rules: {
            'no-unused-vars': ['error', { args: 'none' }],
            indent: ['error', 4],
            quotes: ['error', 'single'],
            semi: ['error', 'always'],
        },
    },
    {
        // El código dentro de browser.execute() corre en el navegador (usa window).
        files: ['wdio.conf.js'],
        languageOptions: { globals: globals.browser },
    },
];
