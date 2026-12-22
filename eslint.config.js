const js = require('@eslint/js');
const globals = require('globals');
const playwright = require('eslint-plugin-playwright');
const prettier = require('eslint-config-prettier');

module.exports = [
  {
    ignores: [
      'node_modules/',
      'playwright-report/',
      'test-results/',
      'blob-report/',
      'allure-results/',
      'allure-report/',
    ],
  },
  js.configs.recommended,
  { languageOptions: { sourceType: 'commonjs', globals: globals.node } },
  {
    ...playwright.configs['flat/recommended'],
    files: ['tests/**'],
    settings: { playwright: { globalAliases: { test: ['setup'] } } }, // auth.setup.js
  },
  prettier,
];
