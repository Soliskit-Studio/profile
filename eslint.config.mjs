import { defineConfig } from 'eslint/config'
import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import promise from 'eslint-plugin-promise'
import prettierRecommended from 'eslint-plugin-prettier/recommended'

export default defineConfig(
  { ignores: ['node_modules/', '.next/', 'out/'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  promise.configs['flat/recommended'],
  prettierRecommended,
  {
    // tsconfig.json includes JS and MJS with checkJs, so the project service
    // can type it.
    files: ['**/*.{js,mjs,d.ts}'],
    extends: [
      ...tseslint.configs.recommendedTypeChecked,
      ...tseslint.configs.strictTypeChecked
    ].map((config) => ({ ...config, files: ['**/*.{js,mjs,d.ts}'] })),
    languageOptions: {
      parserOptions: { projectService: true }
    }
  },
  {
    languageOptions: {
      parserOptions: { ecmaFeatures: { jsx: true } }
    },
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
    // Page and component code renders in the browser, so it gets the
    // browser globals instead of the Node ones.
    files: ['components/**/*.js', 'pages/**/*.js'],
    languageOptions: {
      globals: { ...globals.browser }
    }
  }
)
