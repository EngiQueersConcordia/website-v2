// src/i18n/index.ts
import i18next, { type i18n } from "i18next";
import type { APIContext, AstroGlobal } from "astro";

const files = import.meta.glob<Record<string, string>>("./locales/*/*.json", {
  eager: true,
  import: "default",
});
const resources: Record<string, Record<string, Record<string, string>>> = {};
for (const [path, data] of Object.entries(files)) {
  const [, lng, ns] = path.match(/\.\/locales\/([^/]+)\/([^/]+)\.json$/)!;
  (resources[lng] ??= {})[ns] = data;
}

export const languages = { en: "English", fr: "Français" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = "en";

export async function initI18n(context: APIContext): Promise<i18n> {
  const i18n = i18next.createInstance();
  await i18n.init({
    resources,
    debug: true,
    fallbackLng: defaultLang,
    fallbackNS: "common",
    defaultNS: "common",
    interpolation: { escapeValue: false }, // Astro escapes what {t(...)} renders
  });

  const lang = context.params["lang"] ?? defaultLang;
  await i18n.changeLanguage(lang);
  return i18n;
}

// A t() for one language and, if given, one namespace.
// export const getT = (lang: Lang, ns?: string) => i18n.getFixedT(lang, ns);

export function getStaticPaths() {
  return (Object.keys(languages) as (string | undefined)[])
    .concat([undefined])
    .map((lang) => ({
      params: { lang },
    }));
}

export function delocalizePath(path: string) {
  const pathComponents = path.split("/");
  if (
    pathComponents.length >= 2 &&
    pathComponents.at(0) === "" &&
    pathComponents.at(1)! in languages
  ) {
    pathComponents.splice(1, 1);
    return pathComponents.join("/");
  }

  if (pathComponents.length >= 1 && pathComponents.at(0)! in languages) {
    pathComponents.splice(0, 1);
    return pathComponents.join("/");
  }

  return path;
}
