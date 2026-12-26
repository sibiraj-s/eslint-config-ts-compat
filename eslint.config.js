import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tscompat from './index.js';
import tseslint from 'typescript-eslint';

export default defineConfig(
  js.configs.recommended,
  tscompat,
  tseslint.configs.recommended,
);
