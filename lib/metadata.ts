import type { Metadata } from "next";
import shareImage from "@/assets/share.png";
import { copy, href, type Lang, type PageKey } from "./i18n";

export function pageMetadata(lang: Lang, page: PageKey): Metadata {
  const { title, description } = copy[lang].meta[page];
  const images = [
    { url: shareImage.src, width: shareImage.width, height: shareImage.height, alt: "Spark Kids" },
  ];
  return {
    title,
    description,
    alternates: {
      canonical: href(lang, page),
      languages: {
        en: href("en", page),
        "zh-Hans": href("zh", page),
        "x-default": href("en", page),
      },
    },
    openGraph: {
      type: "website",
      siteName: "Spark Kids",
      locale: lang === "zh" ? "zh_CN" : "en_US",
      url: href(lang, page),
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
