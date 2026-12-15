import type { Lang } from "../../i18n/config";
import type { TimelineEntry } from "../types";
import { timeline as es } from "./es";
import { timeline as en } from "./en";
import { timeline as pt } from "./pt";

const experienceByLang: Record<Lang, readonly TimelineEntry[]> = {
  es,
  en,
  pt,
};

export function getTimeline(lang: Lang): readonly TimelineEntry[] {
  return experienceByLang[lang];
}
