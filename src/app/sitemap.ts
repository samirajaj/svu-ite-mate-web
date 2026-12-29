import type { MetadataRoute } from "next";
import { site, locales } from "@/lib/locale";
import { alternateLanguages } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = site;
  if (!origin) return [];
  return locales.flatMap((lang) =>
    (["", "/centers"] as const).map((path) => ({
      url: origin + "/" + lang + path,
      alternates: { languages: alternateLanguages(origin, path) },
    })),
  );
}
