/* eslint-disable */
import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import css from "@eslint/css";
import { defineConfig, globalIgnores, includeIgnoreFile } from "eslint/config";
import astro from "eslint-plugin-astro";
import { resolve } from "node:path";
import eslintConfigPrettier from "eslint-config-prettier/flat";
import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended";
import jsxA11y from "eslint-plugin-jsx-a11y-x";

export default defineConfig([
  includeIgnoreFile(resolve(import.meta.dirname, ".gitignore")),
  globalIgnores(["src/@types/resources.d.ts"]),
  {
    files: ["**/*.css"],
    language: "css/css",
    plugins: { css },
    extends: ["css/recommended"],
  },
  {
    files: ["**/*.{js,ts,tsx,mts,mjs,cts,cjs,astro}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.strictTypeChecked,
      tseslint.configs.stylisticTypeChecked,
      astro.configs.recommended,
    ],
  },
  {
    languageOptions: {
      globals: {
        ...globals.browser,
      },
      parserOptions: {
        // Required to enable type-checked rules.
        project: true,
        tsconfigRootDir: import.meta.dirname,
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
  },
  // `client-side-ts` extracts <script> tags from Astro components.
  {
    files: ["**/*.astro"],
    processor: astro.processors["client-side-ts"],
  },
  eslintConfigPrettier,
  eslintPluginPrettierRecommended,
  jsxA11y.configs.recommended,
  {
    rules: {
      // I'm an adult i can use nonnull asserts if i want
      "@typescript-eslint/no-non-null-assertion": "off",
      // Messes with tailwind @rules
      "css/no-invalid-at-rules": "off",
    },
  },
]);
