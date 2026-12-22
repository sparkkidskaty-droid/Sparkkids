import { en } from "./copy/en";
import { zh } from "./copy/zh";

export type Lang = "en" | "zh";
export type Copy = typeof en;

export const copy: Record<Lang, Copy> = { en, zh };

export const SITE_URL = "https://www.sparkkids.org";

/** Every public page, by its English path. Chinese lives at the same path under /zh. */
export const PATHS = {
  home: "/",
  about: "/about",
  team: "/team",
  programs: "/programs",
  gallery: "/gallery",
  getInvolved: "/get-involved",
  contact: "/contact",
} as const;

export type PageKey = keyof typeof PATHS;

export function href(lang: Lang, page: PageKey): string {
  const path = PATHS[page];
  if (lang === "en") return path;
  return path === "/" ? "/zh" : `/zh${path}`;
}
