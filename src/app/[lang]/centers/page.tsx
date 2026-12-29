import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { SiteFrame, CentersBanner } from "@/components/site-frame";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { language, type Route } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { checkedOn, findCenter } from "@/shared/centers";
import manifest from "../../../../reference-manifest.json";

const titles = {
  ar: "كيف أعرف مركز امتحاني في الجامعة الافتراضية السورية؟",
  en: "How do I find my SVU exam center?",
};
const instructions = {
  ar: "افتح جدول الامتحانات الشخصي في بوابة الجامعة واقرأ رمز المركز والمدينة في عمود Telecenter. طابقهما مع دليل الجامعة، ثم راجع آخر إعلان قبل التوجّه إلى المركز.",
  en: "Open your personal Exam Time Table in the university portal. Match the code and city in the Telecenter column with the SVU directory. Check the latest announcement before travelling.",
};

export async function generateMetadata({ params }: Route) {
  const lang = await language(params);
  return pageMetadata(
    lang,
    titles[lang] + " | SVU ITE Mate",
    instructions[lang],
    "/centers",
  );
}

export default async function CenterGuide({ params }: Route) {
  const lang = await language(params);
  const ar = lang === "ar";
  const reviewed = new Intl.DateTimeFormat(ar ? "ar-SY" : "en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(checkedOn + "T00:00:00Z"));

  const links = ar
    ? [
        {
          title: "داخل سورية",
          url: "https://svuonline.org/ar/مراكز-النفاذ/داخلية",
        },
        {
          title: "خارج سورية",
          url: "https://svuonline.org/ar/مراكز-النفاذ/خارجية",
        },
      ]
    : [
        {
          title: "Official SVU directory",
          url: "https://svuonline.org/en/content/telecenters",
        },
      ];
  return (
    <SiteFrame lang={lang} centers>
      <main id="main">
        <CentersBanner>
          <h1 className="text-primary text-balance text-3xl leading-snug sm:text-4xl md:text-3xl lg:text-4xl xl:text-5xl lg:leading-snug">
            {titles[lang]}
          </h1>
          <div className="mt-4 max-w-lg text-base leading-8 sm:text-lg sm:leading-9">
            {instructions[lang]}
          </div>
          <div data-share-exclude className="mt-6 flex flex-wrap gap-2">
            {links.map((link) => (
              <Button
                asChild
                key={link.url}
                className="min-h-12 gap-1 px-2 text-sm font-semibold lg:gap-2 lg:px-5 lg:text-base"
              >
                <Link href={link.url}>
                  {link.title}
                  <ArrowUpRight data-icon="inline-end" aria-hidden />
                </Link>
              </Button>
            ))}
          </div>
        </CentersBanner>
        <section className="mx-auto max-w-5xl px-6 py-14 sm:px-10 sm:py-20">
          <h2 className="text-3xl leading-relaxed text-primary sm:text-4xl">
            {ar ? "عناوين مراكز النفاذ" : "Telecenter addresses"}
          </h2>
          <div className="mt-3 mb-8 max-w-2xl leading-8 text-muted-foreground">
            {ar
              ? "آخر مراجعة في " +
                reviewed +
                ". إذا لم تجد رمز مركزك هنا، افتح دليل الجامعة الكامل أعلاه."
              : "Last checked on " +
                reviewed +
                ". If your code is missing, open the full university directory above."}
          </div>
          {manifest.centers.keys.map((key) => {
            const venue = findCenter(key);
            if (!venue) throw Error("Unknown center reference");
            return (
              <div
                key={venue.code}
                itemScope
                itemType="https://schema.org/Place"
              >
                <Separator />
                <div className="grid items-start gap-3 py-6 sm:grid-cols-[13rem_1fr] sm:gap-7">
                  <div className="flex items-center gap-3">
                    <MapPin className="size-5 shrink-0 text-gold" aria-hidden />
                    <Badge
                      itemProp="name"
                      variant="secondary"
                      dir="ltr"
                      className="min-h-8 px-3 text-base"
                    >
                      {key}
                    </Badge>
                  </div>
                  <div>
                    <div itemProp="address" className="text-lg leading-8">
                      {venue[lang]}
                    </div>
                    <Button asChild variant="link" className="min-h-11 px-0">
                      <Link itemProp="url" href={venue.source}>
                        {ar ? "صفحة المركز" : "SVU listing"} · {venue.code}
                        <ArrowUpRight data-icon="inline-end" aria-hidden />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </section>
      </main>
    </SiteFrame>
  );
}
