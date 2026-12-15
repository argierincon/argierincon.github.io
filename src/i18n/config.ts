export const defaultLang = "es" as const;

export const languages = {
  es: { name: "Español", htmlLang: "es", ogLocale: "es_ES", hreflang: "es" },
  en: { name: "English", htmlLang: "en", ogLocale: "en_US", hreflang: "en" },
  pt: {
    name: "Português",
    htmlLang: "pt-PT",
    ogLocale: "pt_PT",
    hreflang: "pt-PT",
  },
} as const;

export type Lang = keyof typeof languages;

export const nonDefaultLangs = (Object.keys(languages) as Lang[]).filter(
  (lang) => lang !== defaultLang,
);
