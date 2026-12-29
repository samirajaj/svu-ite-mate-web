import Link from "next/link";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionContent,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CampusBanner, SiteFrame } from "@/components/site-frame";
import { AppPreview } from "@/components/preview";
import { GradeCalculator } from "@/components/grade-calculator";
import { language, answers, type Route } from "@/lib/locale";

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
export async function generateMetadata({ params }: Route): Promise<Metadata> {
  const lang = await language(params);
  const ar = lang === "ar";
  const title = ar
    ? "رفيق طالب الهندسة المعلوماتية في الجامعة الافتراضية السورية | SVU ITE Mate"
    : "SVU ITE Mate | Syrian Virtual University ITE student companion";
  const description = ar
    ? "نظّم المقررات والامتحانات والوظائف دون اتصال على Android، واحسب علامة الامتحان المطلوبة للنجاح في مقررات ITE. مشروع طلابي مستقل."
    : "Organize courses, exams and assignments offline on Android. Estimate the exam mark you need to pass an ITE course. An independent project for SVU ITE students.";
  return pageMetadata(lang, title, description);
}

export default async function Home({ params }: Route) {
  const lang = await language(params),
    ar = lang === "ar";
  return (
    <SiteFrame lang={lang}>
      <main>
        <CampusBanner>
          <h1
            className={
              ar
                ? "text-primary text-balance text-4xl leading-[1.45] sm:text-5xl md:text-4xl lg:text-5xl xl:text-6xl"
                : "text-primary text-balance text-3xl leading-tight sm:text-4xl md:text-3xl lg:text-4xl xl:text-5xl"
            }
          >
            {ar
              ? "جدولك في الجامعة الافتراضية السورية"
              : "Your SVU schedule in one place"}
          </h1>
          <div className="mt-4 max-w-lg text-base leading-8 text-foreground sm:text-lg sm:leading-9">
            {ar
              ? "نظّم محاضراتك ووظائفك وامتحاناتك على هاتفك. رفيق لطلاب الهندسة المعلوماتية يعمل دون إنترنت أو تسجيل دخول."
              : "Plan classes, deadlines and exams offline. A companion for Information Technology Engineering students at the Syrian Virtual University, with no sign-in required."}
          </div>
          <div
            data-share-exclude
            className="mt-7 grid grid-cols-2 gap-2 min-[480px]:flex min-[480px]:flex-wrap lg:gap-3"
          >
            <Button
              asChild
              className="min-h-12 gap-1 px-2 text-sm font-semibold lg:gap-2 lg:px-5 lg:text-base"
            >
              <Link href="#preview">
                {ar ? "عن التطبيق" : "Explore app"}
                <ArrowDown data-icon="inline-end" aria-hidden />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="min-h-12 border-brass bg-background gap-1 px-2 text-sm text-primary lg:gap-2 lg:px-5 lg:text-base hover:text-foreground"
            >
              <Link href={"/" + lang + "/centers"}>
                <MapPin data-icon="inline-start" aria-hidden />
                {ar ? "مراكز الامتحان" : "Exam centers"}
              </Link>
            </Button>
          </div>
        </CampusBanner>
        <div className="bg-secondary/60">
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <AppPreview lang={lang} />
          </div>
        </div>
        <GradeCalculator ar={ar} />
        <section
          id="questions"
          itemScope
          itemType="https://schema.org/FAQPage"
          className="mx-auto grid max-w-6xl scroll-mt-4 items-start gap-6 px-6 py-14 sm:px-10 sm:py-20 md:grid-cols-[1fr_2fr]"
        >
          <h2 className="text-3xl leading-relaxed text-primary sm:text-4xl">
            {ar ? "أسئلة الطلاب" : "Student questions"}
          </h2>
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
                  className="min-h-14 py-4 text-lg leading-8 font-semibold"
                >
                  {item.question}
                </AccordionTrigger>
                <AccordionContent
                  itemProp="acceptedAnswer"
                  itemScope
                  itemType="https://schema.org/Answer"
                  className="pb-5 text-base leading-8 text-muted-foreground"
                >
                  <div itemProp="text">{item.answer}</div>
                  {"source" in item && (
                    <Button variant="link" asChild className="min-h-11 px-0">
                      <Link href={item.source}>
                        {item.label}
                        <ArrowUpRight data-icon="inline-end" aria-hidden />
                      </Link>
                    </Button>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </main>
    </SiteFrame>
  );
}
