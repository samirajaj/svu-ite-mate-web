import Image from "next/image";
import { PublicLink } from "@/components/public-link";
import {
  Calculator,
  Download,
  CalendarDays,
  CalendarPlus,
  Import,
  MapPin,
  Smartphone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { IconLink } from "@/components/site-frame";
import { androidDownload, type Locale } from "@/lib/locale";
import scheduleAr from "../../public/screens/schedule-ar.png";
import scheduleEn from "../../public/screens/schedule-en.png";
import importAr from "../../public/screens/import-ar.png";
import importEn from "../../public/screens/import-en.png";
import eventAr from "../../public/screens/event-ar.png";
import eventEn from "../../public/screens/event-en.png";

export function AppPreview({ lang }: { lang: Locale }) {
  const ar = lang === "ar";
  const screens = [
    {
      key: "schedule",
      image: ar ? scheduleAr : scheduleEn,
      Icon: CalendarDays,
      title: ar ? "جدولي" : "Schedule",
      alt: ar
        ? "جدول المقررات وبطاقة الامتحان القادم ومكانه والعدّ التنازلي"
        : "Course schedule with the next exam, venue and countdown",
      caption: ar
        ? "اعرف كم بقي لامتحانك وأين ستقدّمه."
        : "Check your next exam venue and countdown.",
    },
    {
      key: "event",
      image: ar ? eventAr : eventEn,
      Icon: CalendarPlus,
      title: ar ? "المواعيد" : "Events",
      alt: ar
        ? "إضافة موعد محاضرة أو وظيفة أو امتحان لمقرر"
        : "Course editor for lectures, assignments and exams",
      caption: ar
        ? "أضف محاضرة أو موعد تسليم أو امتحاناً لمقررك."
        : "Add a lecture, deadline or exam to a course.",
    },
    {
      key: "import",
      image: ar ? importAr : importEn,
      Icon: Import,
      title: ar ? "الاستيراد" : "Import",
      alt: ar
        ? "استيراد جدول من بوابة الجامعة مع خيار حفظ بيانات المدرّسين"
        : "Timetable import with an option to save instructor details",
      caption: ar
        ? "انسخ جدولك من بوابة الجامعة وراجع الشُّعب قبل الحفظ."
        : "Paste your timetable and check your sections before saving.",
    },
  ];
  return (
    <section
      itemScope
      itemType="https://schema.org/MobileApplication"
      aria-labelledby="preview-heading"
      className="relative isolate overflow-hidden bg-background"
    >
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[25rem] md:inset-y-0 md:start-auto md:h-full md:w-[55%]">
        <Image
          src="/images/campus.webp"
          alt=""
          fill
          preload
          unoptimized
          className="object-cover object-[22%_center] dark:brightness-60"
        />
        <div className="absolute inset-0 bg-linear-to-b from-background via-background/20 via-45% to-background/5 md:bg-linear-to-r md:from-5% md:via-background/25 md:via-55% rtl:md:bg-linear-to-l" />
      </div>
      <Tabs
        defaultValue="schedule"
        dir={ar ? "rtl" : "ltr"}
        className="relative mx-auto max-w-7xl justify-center gap-0 px-5 pt-6 pb-7 sm:px-10 md:min-h-[34.5rem] md:py-8 xl:min-h-[38rem] lg:py-10"
      >
        <div className="min-w-0 md:w-1/2">
          <div
            dir="ltr"
            className="flex w-fit items-center gap-2.5 text-sm font-semibold text-gold sm:text-base"
          >
            <div itemProp="name">SVU ITE Mate</div>
            <div className="h-px w-8 bg-brass" aria-hidden />
            <div itemProp="operatingSystem" className="flex items-center gap-1">
              <Smartphone aria-hidden className="size-4" />
              Android
            </div>
          </div>
          <h1
            id="preview-heading"
            className="mt-3 text-balance text-[1.75rem] leading-snug min-[380px]:text-[2rem] rtl:max-sm:text-4xl text-primary sm:text-5xl md:text-4xl lg:text-5xl xl:text-6xl"
          >
            {ar
              ? "جدولك الجامعي معك حتى دون إنترنت"
              : "Your SVU schedule, even offline"}
          </h1>
          <div
            itemProp="description"
            className="mt-2 max-w-lg text-pretty leading-7 sm:text-lg sm:leading-8 lg:mt-5"
          >
            {ar
              ? "نظّم محاضراتك ووظائفك وامتحاناتك دون تسجيل دخول. لطلاب الهندسة المعلوماتية في الجامعة الافتراضية السورية."
              : "Track classes, deadlines and exams without signing in. Built for ITE students at the Syrian Virtual University."}
          </div>
          <div
            data-share-exclude
            className="mt-4 flex max-w-sm items-center gap-2 lg:mt-7"
          >
            <Button
              asChild
              className="min-h-12 flex-1 gap-2 px-3 text-base font-semibold"
            >
              <PublicLink itemProp="downloadUrl" href={androidDownload}>
                <Download
                  data-icon="inline-start"
                  aria-hidden
                  className="size-5"
                />
                {ar ? "تنزيل التطبيق" : "Download app"}
                <div className="border-s border-current/40 ps-2 text-xs">
                  APK
                </div>
              </PublicLink>
            </Button>
            <IconLink
              href="#calculator"
              label={ar ? "حاسبة النجاح" : "Grade calculator"}
              icon={Calculator}
              variant="outline"
            />
            <IconLink
              href={"/" + lang + "/centers"}
              label={ar ? "مراكز الامتحان" : "Exam centers"}
              icon={MapPin}
              variant="outline"
            />
          </div>
          <TabsList
            variant="line"
            data-share-exclude
            id="preview"
            aria-label={ar ? "شاشات التطبيق" : "App screens"}
            className="mt-3 w-full max-w-sm scroll-mt-20 border-b p-0 group-data-horizontal/tabs:h-auto lg:mt-9"
          >
            {screens.map(({ key, title, Icon }) => (
              <TabsTrigger
                key={key}
                value={key}
                className="min-h-12 gap-1 px-1 text-muted-foreground after:bg-primary group-data-horizontal/tabs:after:-bottom-px data-active:font-semibold data-active:text-primary sm:gap-2 sm:text-base dark:data-active:text-primary"
              >
                <Icon aria-hidden />
                {title}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        {screens.map(({ key, image, alt, caption }) => (
          <TabsContent
            value={key}
            key={key}
            className="flex-none rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 md:w-1/2"
          >
            <div
              data-share-exclude
              className="mt-2 min-h-12 max-w-sm text-pretty text-sm leading-6 text-muted-foreground sm:text-base"
            >
              {caption}
            </div>
            <div className="mx-auto mt-1 w-[12rem] md:absolute md:end-1/4 md:top-1/2 md:mt-0 md:w-[13.25rem] md:translate-x-1/2 md:-translate-y-1/2 lg:w-[14.5rem] rtl:md:-translate-x-1/2">
              <Image
                itemProp="screenshot"
                src={image}
                alt={alt}
                sizes="(min-width: 1024px) 232px, 212px"
                loading="eager"
                className="h-auto w-full rounded-[2rem] border-[5px] border-ink shadow-2xl ring-1 ring-brass"
              />
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
