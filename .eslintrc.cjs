/* eslint-disable prettier/prettier */
/* eslint-disable no-undef */
module.exports = {
  env: {
    browser: true,
    es2020: true,
  },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
    'plugin:storybook/recommended',
    'plugin:prettier/recommended',
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  plugins: ['react-refresh', 'prettier', 'check-file'],
  rules: {
    'react-refresh/only-export-components': 'warn',
    'prettier/prettier': 'error',
    '@typescript-eslint/no-explicit-any': 'off',
    "check-file/filename-naming-convention": [
      "error",
      {
        "**/*.{jsx,tsx}": "KEBAB_CASE",
        "**/*.{js,ts}": "KEBAB_CASE"
      }
    ],
    "check-file/folder-naming-convention": [
      "error",
      {
        "src/**/": "KEBAB_CASE",
        "mocks/*/": "KEBAB_CASE"
      }
    ]
  },
  overrides: [
    {
      "files": ["**/*.stories.ts"],
      "excludedFiles": ["src/stories/**"],
      "rules": {
        "check-file/filename-naming-convention": [
          "error",
          {
            "**/*.stories.ts": "^[a-z]+(?:[A-Z][a-z]+)*\\.stories\\.ts$"
          }
        ]
      }
    }
  ],
};
