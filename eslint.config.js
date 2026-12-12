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
            // Node para la configuración y browser para el código dentro de browser.execute().
            globals: { ...globals.node, ...globals.browser },
        },
        rules: {
            'no-unused-vars': ['error', { args: 'none' }],
            indent: ['error', 4],
            quotes: ['error', 'single'],
            semi: ['error', 'always'],
        },
    },
];
