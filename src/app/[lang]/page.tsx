import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AccordionItem,
  AccordionContent,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { QuestionList } from "@/components/question-list";
import { SiteFrame } from "@/components/site-frame";
import { AppPreview } from "@/components/preview";
import { GradeCalculator } from "@/components/grade-calculator";
import { language, answers, type Route } from "@/lib/locale";

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
export async function generateMetadata({ params }: Route): Promise<Metadata> {
  const lang = await language(params);
  const ar = lang === "ar";
  const title = ar
    ? "SVU ITE Mate | جدول الطالب وحاسبة النجاح في الهندسة المعلوماتية"
    : "SVU ITE Mate | Offline timetable and ITE grade calculator";
  const description = ar
    ? "رفيق مستقل لطلاب الجامعة الافتراضية السورية. نظّم محاضراتك وامتحاناتك على Android دون إنترنت، واحسب علامة الامتحان المطلوبة للنجاح في مقررات ITE."
    : "Organize courses, exams and assignments offline on Android. Estimate the exam mark you need to pass an ITE course. An independent project for SVU ITE students.";
  return pageMetadata(lang, title, description);
}

export default async function Home({ params }: Route) {
  const lang = await language(params),
    ar = lang === "ar";
  return (
    <SiteFrame lang={lang}>
      <main id="main">
        <AppPreview lang={lang} />
        <GradeCalculator ar={ar} />
        <section
          id="questions"
          itemScope
          itemType="https://schema.org/FAQPage"
          className="mx-auto grid max-w-6xl scroll-mt-16 items-start gap-6 px-6 py-14 sm:px-10 sm:py-20 md:grid-cols-[1fr_2fr]"
        >
          <h2 className="text-3xl leading-relaxed text-primary sm:text-4xl">
            {ar ? "أسئلة الطلاب" : "Student questions"}
          </h2>
          <QuestionList ids={answers[lang].map((item) => item.id)}>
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
          </QuestionList>
        </section>
      </main>
    </SiteFrame>
  );
}
