import { site } from "@/lib/locale";
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: site ? "/" : undefined,
      disallow: site ? undefined : "/",
    },
    sitemap: site ? site + "/sitemap.xml" : undefined,
  };
}
