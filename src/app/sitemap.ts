import { site, locales } from "@/lib/locale";
export default function sitemap() {
  return site ? locales.map((lang) => ({ url: site + "/" + lang })) : [];
}
