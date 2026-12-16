import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    ...playwright.configs['flat/recommended'],
    files: ['tests/**/*.ts', 'tests/**/*.js'],
    rules: {
      ...playwright.configs['flat/recommended'].rules,
      // Customize or relax rules as needed, for example:
      // 'playwright/no-skipped-test': 'warn',
    },
  },
  {
    ignores: ['playwright-report/**', 'test-results/**', 'node_modules/**'],
  }
);