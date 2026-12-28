import { site, locales } from "@/lib/locale";
export default function sitemap() {
  if (!site) return [];
  return locales.flatMap((lang) =>
    ["", "/centers"].map((path) => ({ url: site + "/" + lang + path })),
  );
}
