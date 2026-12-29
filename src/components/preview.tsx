import Image from "next/image";
import scheduleAr from "../../public/screens/schedule-ar.png";
import scheduleEn from "../../public/screens/schedule-en.png";
import importAr from "../../public/screens/import-ar.png";
import importEn from "../../public/screens/import-en.png";
import {
  CalendarDays,
  ListChecks,
  CalendarCheck,
  WifiOff,
  BookOpen,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Locale } from "@/lib/locale";

export function AppPreview({ lang }: { lang: Locale }) {
  const ar = lang === "ar";
  const screens = [
    {
      key: "schedule",
      image: ar ? scheduleAr : scheduleEn,
      Icon: CalendarDays,
      title: ar ? "جدولي" : "Schedule",
      alt: ar
        ? "جدول المقررات مع وقت الامتحان القادم ومكانه والعدّ التنازلي"
        : "Course schedule showing the next exam, venue and remaining time",
    },
    {
      key: "import",
      image: ar ? importAr : importEn,
      Icon: ListChecks,
      title: ar ? "الاستيراد" : "Import",
      alt: ar
        ? "شاشة استيراد جدول المقررات وخيار تضمين بيانات المدرّسين"
        : "Class import screen with the optional instructor details setting",
    },
  ];
  return (
    <section
      itemScope
      itemType="https://schema.org/MobileApplication"
      aria-labelledby="preview-heading"
      id="preview"
      className="py-14 sm:py-20"
    >
      <Tabs
        defaultValue="schedule"
        dir={ar ? "rtl" : "ltr"}
        className="grid items-center gap-8 md:grid-cols-[1.1fr_1fr] md:gap-12"
      >
        <div>
          <div
            dir="ltr"
            className="flex w-fit items-center gap-3 text-sm font-semibold text-gold"
          >
            <div itemProp="name">SVU ITE Mate</div>
            <div className="h-px w-8 bg-brass" aria-hidden />
            <div itemProp="operatingSystem">Android</div>
          </div>
          <h2
            id="preview-heading"
            className="mt-5 max-w-lg text-balance text-3xl leading-snug text-primary sm:text-4xl sm:leading-snug"
          >
            {ar
              ? "من جدول الجامعة إلى هاتفك"
              : "From the university portal to your phone"}
          </h2>
          <div
            itemProp="description"
            className="mt-6 grid max-w-lg gap-5 text-base leading-8"
          >
            {[
              {
                Icon: BookOpen,
                text: ar
                  ? "انسخ مقرراتك من بوابة الجامعة وراجع الشُّعب قبل حفظها."
                  : "Copy your courses from the university portal and check each section before saving.",
              },
              {
                Icon: CalendarCheck,
                text: ar
                  ? "اعرف كم بقي لامتحانك وانتبه إلى تداخل المواعيد."
                  : "See how long you have until the next exam and spot overlapping dates.",
              },
              {
                Icon: WifiOff,
                text: ar
                  ? "افتح جدولك وسجّل تسليم وظائفك دون اتصال بالإنترنت."
                  : "Open your schedule and mark assignments as submitted, even offline.",
              },
            ].map(({ Icon, text }) => (
              <div key={text} className="flex items-start gap-4">
                <Icon
                  className="mt-1.5 size-5 shrink-0 text-primary"
                  aria-hidden
                />
                <div>{text}</div>
              </div>
            ))}
          </div>
          <TabsList
            aria-label={ar ? "لقطات التطبيق" : "App screenshots"}
            className="mt-7 w-full max-w-sm border border-input/60 group-data-horizontal/tabs:h-auto"
          >
            {screens.map(({ key, title, Icon }) => (
              <TabsTrigger
                key={key}
                value={key}
                className="min-h-12 gap-2 text-base text-foreground data-active:border-2 data-active:border-primary data-active:font-semibold data-active:text-primary dark:text-foreground dark:data-active:border-primary dark:data-active:bg-background dark:data-active:text-primary"
              >
                <Icon data-icon="inline-start" aria-hidden />
                {title}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        {screens.map(({ key, alt, image }) => (
          <TabsContent
            value={key}
            key={key}
            className="mx-auto w-full max-w-64 rounded-[2rem] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
          >
            <Image
              itemProp="screenshot"
              src={image}
              sizes="(max-width: 300px) 85vw, 256px"
              alt={alt}
              className="h-auto w-full rounded-[2rem] border-[5px] border-ink shadow-xl"
            />
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
