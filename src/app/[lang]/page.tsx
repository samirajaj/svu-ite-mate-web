import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  MapPin,
  CheckCheck,
  WifiOff,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionItem,
  AccordionContent,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Controls } from "@/components/preferences";
import { AppPreview } from "@/components/preview";
import { ExamClock } from "@/components/clock";
import { language, repo, answers, type Route } from "@/lib/locale";

export default async function Home({ params }: Route) {
  const lang = await language(params),
    ar = lang === "ar";
  const features = [
    {
      Icon: CalendarDays,
      title: ar ? "الموعد القادم" : "See what’s next",
      body: ar
        ? "راجع تاريخ الامتحان ومكانه والوقت المتبقي، وتنبّه إلى أي تداخل في المواعيد."
        : "Check the date, location and countdown. Spot overlapping events.",
    },
    {
      Icon: CheckCheck,
      title: ar ? "الوظائف" : "Track assignments",
      body: ar
        ? "أضف وظيفة إلى مقررها وسجّل تسليمها دون انتظار صدور العلامة."
        : "Attach deadlines to courses and mark submissions before grades are published.",
    },
    {
      Icon: WifiOff,
      title: ar ? "دون اتصال" : "Work offline",
      body: ar
        ? "رتّب مقررات كل فصل على هاتفك. لا حساب ولا مزامنة مع الجامعة."
        : "Keep each term on your phone. No account or connection to the university is required.",
    },
  ];
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-10">
      <header className="flex min-h-20 items-center justify-between gap-2 border-b">
        <div className="flex items-center gap-3" dir="ltr">
          <div className="rounded-xl bg-primary p-2.5 text-primary-foreground">
            <BookOpen aria-hidden className="size-5" />
          </div>
          <div className="text-lg font-bold tracking-tight">SVU ITE Mate</div>
        </div>
        <Controls ar={ar} />
      </header>
      <main>
        <section className="grid items-center gap-10 py-12 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <Badge variant="secondary" className="min-h-8 gap-2 px-3 text-sm">
              <div className="size-2 rounded-full bg-primary" />
              {ar ? "تطبيق Android قيد التطوير" : "Android app in development"}
            </Badge>
            <h1
              className={
                ar
                  ? "mt-5 text-balance text-4xl leading-[1.45] font-bold sm:text-6xl"
                  : "mt-5 text-balance text-5xl leading-[1.08] font-bold tracking-tight sm:text-7xl"
              }
            >
              {ar
                ? "مقرراتك ومواعيدك في مكان واحد"
                : "One place for your semester."}
            </h1>
            <div className="mt-5 max-w-[48ch] text-lg leading-9 text-muted-foreground">
              {ar
                ? "رفيق مستقل لطلاب الهندسة المعلوماتية في الجامعة الافتراضية السورية. رتّب امتحاناتك ووظائفك ومحاضراتك حتى دون إنترنت."
                : "An independent companion for Information Technology Engineering students at the Syrian Virtual University. Organize exams, assignments and lectures offline."}
            </div>
            <div className="mt-7 flex flex-wrap gap-2">
              <Button asChild className="min-h-12 px-5">
                <Link href={repo}>
                  {ar ? "التطبيق على GitHub" : "View app on GitHub"}
                  <ArrowUpRight data-icon="inline-end" aria-hidden />
                </Link>
              </Button>
              <Button asChild variant="outline" className="min-h-12 px-5">
                <Link href="#questions">
                  {ar ? "أسئلة شائعة" : "Common questions"}
                </Link>
              </Button>
            </div>
          </div>
          <div className="min-w-0">
            <ExamClock ar={ar} />
          </div>
        </section>
        <section className="grid gap-8 rounded-3xl bg-ink p-7 text-paper sm:p-10 md:grid-cols-3">
          {features.map(({ Icon, title, body }) => (
            <div key={title}>
              <Icon className="mb-5 size-6 text-sun" aria-hidden />
              <h2 className="text-xl font-semibold">{title}</h2>
              <div className="mt-2 leading-8">{body}</div>
            </div>
          ))}
        </section>
        <AppPreview lang={lang} />
        <Separator />
        <section
          id="questions"
          itemScope
          itemType="https://schema.org/FAQPage"
          className="grid scroll-mt-8 gap-6 py-14 sm:py-20 md:grid-cols-[1fr_2fr]"
        >
          <div>
            <h2 className="text-3xl leading-relaxed font-semibold">
              {ar ? "أسئلة شائعة" : "Common questions"}
            </h2>
            <Button
              variant="link"
              asChild
              className="mt-3 min-h-12 px-0 text-base"
            >
              <Link href={"/" + lang + "/centers"}>
                <MapPin data-icon="inline-start" aria-hidden />
                {ar ? "دليل مراكز الامتحان" : "Exam center guide"}
              </Link>
            </Button>
          </div>
          <Accordion
            type="multiple"
            defaultValue={answers[lang].map((item) => item.id)}
          >
            {answers[lang].map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                itemProp="mainEntity"
                itemScope
                itemType="https://schema.org/Question"
              >
                <AccordionTrigger
                  itemProp="name"
                  className="min-h-14 text-base font-semibold"
                >
                  {item.question}
                </AccordionTrigger>
                <AccordionContent
                  itemProp="acceptedAnswer"
                  itemScope
                  itemType="https://schema.org/Answer"
                  className="text-base leading-8 text-muted-foreground"
                >
                  <div itemProp="text">{item.answer}</div>
                  {"source" in item && (
                    <div>
                      <Button variant="link" asChild className="min-h-11 px-0">
                        <Link href={item.source}>
                          {item.label}
                          <ArrowUpRight aria-hidden data-icon="inline-end" />
                        </Link>
                      </Button>
                    </div>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </main>
      <Separator />
      <footer className="flex flex-wrap items-center justify-between gap-4 py-6 text-sm text-muted-foreground">
        <div>
          {ar
            ? "مشروع طلابي مستقل غير تابع للجامعة الافتراضية السورية."
            : "An independent student project, unaffiliated with SVU."}
        </div>
        <nav className="flex flex-wrap gap-1">
          <Button asChild variant="ghost" className="min-h-11">
            <Link href={repo + "-web"}>
              {ar ? "شيفرة الموقع" : "Website source"}
            </Link>
          </Button>
          <Button asChild variant="ghost" className="min-h-11">
            <Link href={repo + "-web/issues/new/choose"}>
              {ar ? "ملاحظاتك" : "Feedback"}
            </Link>
          </Button>
        </nav>
      </footer>
    </div>
  );
}
