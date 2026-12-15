import type { Lang } from "../../i18n/config";
import type { ProjectItem } from "../types";
import { projects as es } from "./es";
import { projects as en } from "./en";
import { projects as pt } from "./pt";

const projectsByLang: Record<Lang, readonly ProjectItem[]> = {
  es,
  en,
  pt,
};

export function getProjects(lang: Lang): readonly ProjectItem[] {
  return projectsByLang[lang];
}
