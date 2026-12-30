import globals from 'globals';
import eslint from '@eslint/js';
import { configs } from 'typescript-eslint';
import { defineConfig } from 'eslint/config';
import { configs as reactConfigs } from 'eslint-plugin-react';
import { configs as hooksConfigs } from 'eslint-plugin-react-hooks';
import { flatConfigs as importConfigs } from 'eslint-plugin-import-x';
import prettierPlugin from 'eslint-plugin-prettier/recommended';

export default defineConfig(
  eslint.configs.recommended,
  ...configs.recommended,
  importConfigs.recommended,
  importConfigs.react,
  importConfigs.typescript,
  reactConfigs.flat['recommended'],
  reactConfigs.flat['jsx-runtime'],
  hooksConfigs.flat['recommended-latest'],
  {
    languageOptions: {
      globals: globals.browser
    },
    rules: {
      'react/jsx-sort-props': 2
    },
    settings: {
      react: {
        version: 'detect'
      }
    }
  },
  {
    files: ['webpack.config.*'],
    languageOptions: {
      globals: globals.node
    }
  },
  prettierPlugin
);
