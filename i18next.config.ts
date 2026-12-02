// i18next.config.ts
import { defineConfig } from "i18next-cli";
import astro from "i18next-cli-plugin-astro";

export default defineConfig({
  locales: ["en", "fr"],
  extract: {
    input: "src/**/*.{astro,ts}",
    output: "src/data/locales/{{language}}/{{namespace}}.json",
    defaultNS: "none",
    preservePatterns: ["home:images.*"],
  },
  plugins: [astro()],
});
