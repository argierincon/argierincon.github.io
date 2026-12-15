export type AccentColor =
  | "lunar-yellow"
  | "mashle-red"
  | "easton-blue"
  | "wand-brown";

export interface TimelineEntry {
  side: "left" | "right";
  year: string;
  milestone: string;
  period: string;
  role: string;
  company: string;
  domain?: string;
  description: string;
  tags: readonly string[];
  accentColor?: AccentColor;
}

export interface EducationItem {
  period: string;
  title: string;
  subtitle: string;
  badges?: readonly string[];
  description?: string;
}

export interface ProjectAction {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
}

export interface ProjectItem {
  id: string;
  index?: string;
  meta?: string;
  title: string;
  shortTitle: string;
  description: string;
  highlights?: readonly string[];
  tags?: readonly string[];
  actions?: readonly ProjectAction[];
  illustrationLabel?: string;
  collapsedTone?: "sheet" | "yellow";
  buttonTone?: "red" | "blue";
}

export interface RichTextSegment {
  text: string;
  strong?: boolean;
}

export type RichText = readonly RichTextSegment[];

export interface AboutContent {
  header: {
    greeting: string;
    name: string;
    subtitle: string;
    badge: string;
    imageAlt: string;
  };
  trajectory: {
    chip: string;
    intro: RichText;
    projects: RichText;
    leadership: RichText;
    chips: readonly string[];
    galleryAria: string;
  };
  personal: {
    chip: string;
    intro: RichText;
    galleryAria: string;
    story: RichText;
    skills: RichText;
  };
  closing: {
    goal: string;
    ctaTitle: string;
    ctaButton: string;
  };
  projectSlideAlts: readonly string[];
  personalSlideAlts: readonly string[];
}
