// @ts-check
import eslint from '@eslint/js';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: [
      'eslint.config.mjs',
      // archivos de demo: ignorados en lint global, pero atrapados por lint-staged con --no-ignore
      'src/demo-precommit/**/*.bad.ts',
      'src/demo-precommit/**/*.bad.spec.ts',
    ],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  eslintPluginPrettierRecommended,
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest,
      },
      sourceType: 'commonjs',
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-floating-promises': 'warn',
      '@typescript-eslint/no-unsafe-argument': 'warn',
      "prettier/prettier": ["error", { endOfLine: "auto" }],

      // --- TUS NUEVAS REGLAS DE ESTÁNDARES ---
      
      // 1. Prevención de Código Espagueti
      "complexity": ["error", 10], 
      "max-depth": ["error", 3], 
      "max-lines-per-function": ["warn", { "max": 60, "skipBlankLines": true, "skipComments": true }],
      "max-params": ["error", 4],

      // 2. Estándar de Nomenclatura
      "@typescript-eslint/naming-convention": [
        "error",
        {
          "selector": "variable",
          "format": ["camelCase", "UPPER_CASE"]
        },
        {
          "selector": "function",
          "format": ["camelCase"]
        },
        {
          "selector": "typeLike",
          "format": ["PascalCase"]
        },
        {
          "selector": "class",
          "format": ["PascalCase"]
        }
      ]
    },
  },
);
