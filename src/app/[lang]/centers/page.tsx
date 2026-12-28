import Link from "next/link";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import { Controls } from "@/components/preferences";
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
  const Back = ar ? ArrowRight : ArrowLeft;
  const links = ar
    ? [
        {
          title: "مراكز داخل سورية",
          url: "https://svuonline.org/ar/مراكز-النفاذ/داخلية",
        },
        {
          title: "مراكز خارج سورية",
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
    <div className="mx-auto max-w-4xl px-5 sm:px-10">
      <header className="flex min-h-20 items-center justify-between gap-2">
        <Button asChild variant="ghost" className="min-h-12 px-1">
          <Link href={"/" + lang}>
            <Back data-icon="inline-start" aria-hidden />
            SVU ITE Mate
          </Link>
        </Button>
        <Controls ar={ar} path="/centers" />
      </header>
      <Separator />
      <main className="py-12 sm:py-16">
        <h1 className="max-w-2xl text-balance text-3xl font-bold leading-relaxed sm:text-5xl sm:leading-[1.4]">
          {titles[lang]}
        </h1>
        <div className="mt-5 max-w-2xl text-lg leading-9 text-muted-foreground">
          {instructions[lang]}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {links.map((link) => (
            <Button asChild key={link.url} className="min-h-12 px-5">
              <Link href={link.url}>
                {link.title}
                <ArrowUpRight data-icon="inline-end" aria-hidden />
              </Link>
            </Button>
          ))}
        </div>
        <section className="mt-14">
          <h2 className="text-2xl font-semibold leading-10">
            {ar ? "أمثلة من دليل الجامعة" : "Examples from the SVU directory"}
          </h2>
          <div className="mt-2 mb-6 leading-8 text-muted-foreground">
            {ar
              ? "هذه عيّنة محدودة راجعناها في " +
                reviewed +
                ". يحدّد جدولك الشخصي مركزك المعتمد."
              : "Limited selection checked on " +
                reviewed +
                ". Only your personal timetable confirms your assignment."}
          </div>
          {manifest.centers.keys.map((key) => {
            const venue = findCenter(key);
            if (!venue) throw Error("Unknown center reference");
            return (
              <div key={venue.code}>
                <Separator />
                <div className="grid gap-2 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <div>
                    <Badge
                      variant="secondary"
                      dir="ltr"
                      className="min-h-8 px-3 text-sm"
                    >
                      {key}
                    </Badge>
                  </div>
                  <div>
                    <div className="leading-8">{venue[lang]}</div>
                    <Button asChild variant="link" className="min-h-11 px-0">
                      <Link href={venue.source}>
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
      <Separator />
      <footer className="py-6 text-sm leading-7 text-muted-foreground">
        {ar
          ? "مشروع طلابي مستقل. تحقّق من أي تغيير لدى الجامعة قبل الامتحان."
          : "Independent student project. Verify changes with SVU before the exam."}
      </footer>
    </div>
  );
}
