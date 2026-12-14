import { createRequire } from "module";
import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const eslintConfigNextDirectory = dirname(createRequire(import.meta.url).resolve("eslint-config-next"));

const compat = new FlatCompat({
  baseDirectory: __dirname,
  resolvePluginsRelativeTo: eslintConfigNextDirectory,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      ".next-dev/**",
      ".wrangler/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
      "playwright-report/**",
      "test-results/**",
      "coverage/**",
      "jest.config.js",
      "playground/**",
    ],
  },
];

export default eslintConfig;
