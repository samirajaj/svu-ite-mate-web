import type { Viewport } from "next";
import "../global.css";

import { language, locales, type Route } from "@/lib/locale";

import { Providers } from "@/components/preferences";

export const viewport: Viewport = { themeColor: "white" };
export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}
export default async function Layout({
  params,
  children,
}: Route & { children: React.ReactNode }) {
  const lang = await language(params);
  const dir = lang === "ar" ? "rtl" : "ltr";
  return (
    <html lang={lang} dir={dir} suppressHydrationWarning>
      <body>
        <Providers dir={dir}>{children}</Providers>
      </body>
    </html>
  );
}
