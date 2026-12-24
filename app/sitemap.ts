import type { MetadataRoute } from "next";
import { href, PATHS, SITE_URL, type PageKey } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(PATHS) as PageKey[]).flatMap((page) => {
    const en = new URL(href("en", page), SITE_URL).toString();
    const zh = new URL(href("zh", page), SITE_URL).toString();
    const alternates = { languages: { en, "zh-Hans": zh } };
    return [
      { url: en, alternates },
      { url: zh, alternates },
    ];
  });
}
