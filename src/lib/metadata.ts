import type { Metadata } from "next";
import { site, type Locale } from "./locale";

type PagePath = "" | "/centers";
export const appName = "SVU ITE Mate";

export function alternateLanguages(origin: string, path: PagePath) {
  return {
    ar: origin + "/ar" + path,
    en: origin + "/en" + path,
    "x-default": origin + "/ar" + path,
  };
}

export function pageMetadata(
  lang: Locale,
  title: string,
  description: string,
  path: PagePath = "",
): Metadata {
  const ar = lang === "ar";
  const canonical = site ? site + "/" + lang + path : undefined;
  const image = site
    ? {
        url:
          site + "/share/" + (path ? "centers" : "home") + "-" + lang + ".jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: path
          ? ar
            ? "دليل مراكز امتحانات الجامعة الافتراضية السورية مع صورة مبنى وزارة التعليم العالي"
            : "SVU exam center guide with the Ministry of Higher Education building"
          : ar
            ? "تطبيق SVU ITE Mate لتنظيم الجدول الدراسي مع صورة مدخل الجامعة الافتراضية السورية"
            : "SVU ITE Mate schedule planner and the Syrian Virtual University entrance",
      }
    : undefined;
  return {
    metadataBase: site ? new URL(site) : undefined,
    applicationName: appName,
    category: "education",
    creator: appName,
    title,
    description,
    alternates: site
      ? { canonical, languages: alternateLanguages(site, path) }
      : undefined,
    robots: {
      index: Boolean(site),
      follow: true,
      googleBot: {
        index: Boolean(site),
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      images: image ? [{ url: image.url, alt: image.alt }] : undefined,
    },
    openGraph: {
      title,
      description,
      locale: ar ? "ar_SY" : "en_GB",
      type: "website",
      alternateLocale: ar ? "en_GB" : "ar_SY",
      siteName: appName,
      url: canonical,
      images: image ? [image] : undefined,
    },
  };
}
