import type { Lang } from "../../i18n/config";
import type { EducationItem } from "../types";
import { items as es } from "./es";
import { items as en } from "./en";
import { items as pt } from "./pt";

const educationByLang: Record<Lang, readonly EducationItem[]> = {
  es,
  en,
  pt,
};

export function getEducation(lang: Lang): readonly EducationItem[] {
  return educationByLang[lang];
}
