// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";

// https://astro.build/config
// noinspection JSUnresolvedReference
export default defineConfig({
  // @ts-expect-error cba to include nodejs types
  // eslint-disable-next-line
  site: process.env.SITE_URL,

  vite: {
    plugins: [tailwindcss()],
  },

  trailingSlash: "never",

  integrations: [mdx()],

  fonts: [
    {
      provider: fontProviders.local(),
      name: "TeX Gyre Bonum",
      cssVariable: "--font-gyre-bonum",
      fallbacks: ["serif"],
      formats: ["woff2"],
      weights: ["400", "700"],
      styles: ["normal", "italic"],
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/texgyrebonum-bold.woff2"],
            weight: "700",
            style: "normal",
          },
          {
            src: ["./src/assets/fonts/texgyrebonum-bolditalic.woff2"],
            weight: "700",
            style: "italic",
          },
          {
            src: ["./src/assets/fonts/texgyrebonum-italic.woff2"],
            weight: "400",
            style: "italic",
          },
          {
            src: ["./src/assets/fonts/texgyrebonum-regular.woff2"],
            weight: "400",
            style: "normal",
          },
        ],
      },
    },
  ],

  i18n: {
    defaultLocale: "en",
    locales: ["en", "fr"],
  },
});
