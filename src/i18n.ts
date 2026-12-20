// src/i18n/index.ts
import i18next, { type i18n } from "i18next";
import { type APIContext } from "astro";

const files = import.meta.glob<Record<string, string>>(
  "./data/locales/*/*.json",
  {
    eager: true,
    import: "default",
  },
);
const resources: Record<string, Record<string, Record<string, string>>> = {};
for (const [path, data] of Object.entries(files)) {
  const [, lng, ns] = /\.\/data\/locales\/([^/]+)\/([^/]+)\.json$/.exec(path)!;
  (resources[lng] ??= {})[ns] = data;
}

export const languages = { en: "English", fr: "Français" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = "en";

export async function initI18n(lang: string | null = null): Promise<i18n> {
  lang ??= defaultLang;

  const i18n = i18next.createInstance();
  await i18n.init({
    resources,
    fallbackLng: !import.meta.env.DEV ? defaultLang : undefined,
    defaultNS: "none",
    interpolation: { escapeValue: false }, // Astro escapes what {t(...)} renders
    parseMissingKeyHandler: !import.meta.env.DEV
      ? undefined
      : (key: string) => `[[MISSING[[${key}]]MISSING]]`,
    returnObjects: true,
  });
  await i18n.changeLanguage(lang);
  return i18n;
}

export function initI18nFromContext(context: APIContext): Promise<i18n> {
  return initI18n(context.params.lang);
}

// A t() for one language and, if given, one namespace.
// export const getT = (lang: Lang, ns?: string) => i18n.getFixedT(lang, ns);

export function getStaticPaths() {
  return (Object.keys(languages) as (string | undefined)[])
    .concat([undefined])
    .filter((x) => x != defaultLang)
    .map((lang) => ({
      params: { lang },
    }));
}

export function delocalizePath(path: string) {
  const pathComponents = path.split("/");
  if (
    pathComponents.length >= 2 &&
    pathComponents.at(0) === "" &&
    // eslint-disable-next-line @typescript-eslint/no-confusing-non-null-assertion
    pathComponents.at(1)! in languages
  ) {
    pathComponents.splice(1, 1);
    return pathComponents.join("/");
  }

  // eslint-disable-next-line @typescript-eslint/no-confusing-non-null-assertion
  if (pathComponents.length >= 1 && pathComponents.at(0)! in languages) {
    pathComponents.splice(0, 1);
    return pathComponents.join("/");
  }

  return path;
}
