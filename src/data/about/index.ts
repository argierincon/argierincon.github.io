import type { Lang } from "../../i18n/config";
import type { AboutContent } from "../types";
import { about as es } from "./es";
import { about as en } from "./en";
import { about as pt } from "./pt";

const aboutByLang: Record<Lang, AboutContent> = { es, en, pt };

export function getAbout(lang: Lang): AboutContent {
  return aboutByLang[lang];
}
