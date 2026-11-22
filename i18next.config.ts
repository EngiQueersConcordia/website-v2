// i18next.config.ts
import { defineConfig } from "i18next-cli";
import astro from "i18next-cli-plugin-astro";

export default defineConfig({
  locales: ["en", "fr"],
  extract: {
    input: "src/**/*.{astro,ts}",
    output: "src/i18n/locales/{{language}}/{{namespace}}.json",
    fallbackNS: "common",
    defaultNS: "common",
  },
  plugins: [astro()],
});
