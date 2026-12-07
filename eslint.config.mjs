import { defineConfig } from 'eslint/config'
import js from '@eslint/js'
import globals from 'globals'
import promise from 'eslint-plugin-promise'
import prettierRecommended from 'eslint-plugin-prettier/recommended'

export default defineConfig(
  { ignores: ['node_modules/'] },
  js.configs.recommended,
  promise.configs['flat/recommended'],
  prettierRecommended,
  {
    linterOptions: {
      reportUnusedDisableDirectives: true
    }
  },
  {
    // Config, tooling and test files run in Node.
    files: ['*.{js,mjs}', 'tests/**/*.mjs'],
    languageOptions: {
      globals: { ...globals.node }
    }
  },
  {
    // Site code runs in the browser.
    files: ['public/**/*.js'],
    languageOptions: {
      globals: { ...globals.browser }
    }
  }
)
