import "../global.css";
import type { Metadata } from "next";
import { language, locales, site, type Route } from "@/lib/locale";
import { Providers } from "@/components/preferences";

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}
export async function generateMetadata({ params }: Route): Promise<Metadata> {
  const lang = await language(params);
  const ar = lang === "ar";
  const title = ar
    ? "رفيق طالب الهندسة المعلوماتية في الجامعة الافتراضية السورية | SVU ITE Mate"
    : "SVU ITE Mate | Syrian Virtual University ITE student companion";
  const description = ar
    ? "نظّم المقررات والامتحانات والوظائف دون اتصال على Android، وحوّل موعد الامتحان من توقيت سورية إلى توقيتك المحلي. مشروع طلابي مستقل."
    : "Organize courses, exams and assignments offline on Android. Convert a Syrian exam time to your local time. An independent project for SVU ITE students.";
  return {
    title,
    description,
    alternates: site
      ? {
          canonical: site + "/" + lang,
          languages: {
            ar: site + "/ar",
            en: site + "/en",
            "x-default": site + "/ar",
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
      url: site ? site + "/" + lang : undefined,
    },
  };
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
