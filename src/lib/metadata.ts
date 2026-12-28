import type { Metadata } from "next";
import { site, type Locale } from "./locale";

export function pageMetadata(
  lang: Locale,
  title: string,
  description: string,
  path: "" | "/centers" = "",
): Metadata {
  const ar = lang === "ar";
  return {
    title,
    description,
    alternates: site
      ? {
          canonical: site + "/" + lang + path,
          languages: {
            ar: site + "/ar" + path,
            en: site + "/en" + path,
            "x-default": site + "/ar" + path,
          },
        }
      : undefined,
    robots: { index: Boolean(site), follow: true },
    twitter: { card: "summary", title, description },
    openGraph: {
      title,
      description,
      locale: ar ? "ar_SY" : "en_GB",
      type: "website",
      alternateLocale: ar ? "en_GB" : "ar_SY",
      siteName: "SVU ITE Mate",
      url: site ? site + "/" + lang + path : undefined,
    },
  };
}
