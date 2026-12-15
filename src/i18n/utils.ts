import { defaultLang, languages, type Lang } from "./config";
import { ui } from "./ui";

export function getLangFromUrl(url: URL): Lang {
  const [, maybeLang] = url.pathname.split("/");
  if (maybeLang && maybeLang in languages) return maybeLang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

export function switchLocalePath(pathname: string, to: Lang): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments[0] && segments[0] in languages) segments.shift();
  const rest = segments.join("/");
  const suffix = rest ? `/${rest}` : "/";
  if (to === defaultLang) return suffix;
  return `/${to}${suffix === "/" ? "/" : suffix}`;
}
