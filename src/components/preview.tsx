import Image from "next/image";
import { CalendarDays, ListChecks } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Locale } from "@/lib/locale";

export function AppPreview({ lang }: { lang: Locale }) {
  const ar = lang === "ar";
  const screens = [
    {
      key: "schedule",
      Icon: CalendarDays,
      title: ar ? "جدولي" : "Schedule",
      alt: ar
        ? "شاشة جدول الطالب مع مقرر تجريبي والعدّ التنازلي للامتحان القادم"
        : "Student schedule showing a sample course and a countdown to the next exam",
    },
    {
      key: "import",
      Icon: ListChecks,
      title: ar ? "الاستيراد" : "Import",
      alt: ar
        ? "شاشة استيراد جدول المقررات وخيار تضمين بيانات المدرّسين"
        : "Class import screen with the optional instructor details setting",
    },
  ];
  return (
    <section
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
          <div className="text-sm font-semibold text-primary">
            {ar ? "من داخل التطبيق" : "Inside the Android app"}
          </div>
          <h2
            id="preview-heading"
            className="mt-3 max-w-md text-balance text-3xl font-bold leading-snug sm:text-4xl sm:leading-snug"
          >
            {ar
              ? "من جدول الجامعة إلى هاتفك"
              : "From the university portal to your phone"}
          </h2>
          <div className="mt-4 max-w-md text-lg leading-9 text-muted-foreground">
            {ar
              ? "انسخ جدولك مرة واحدة، ثم راجع كل مقرر وموعد قبل حفظه. افتح التطبيق لتعرف كم بقي لامتحانك وأين ستقدّمه، حتى في وضع الطيران."
              : "Paste your timetable and review each course and exam before saving. Check the countdown and venue on the way to campus, even in airplane mode."}
          </div>
          <TabsList
            aria-label={ar ? "لقطات التطبيق" : "App screenshots"}
            className="mt-6 w-full max-w-sm group-data-horizontal/tabs:h-auto"
          >
            {screens.map(({ key, title, Icon }) => (
              <TabsTrigger
                key={key}
                value={key}
                className="min-h-12 gap-2 text-base text-foreground dark:text-foreground dark:data-active:bg-background"
              >
                <Icon data-icon="inline-start" aria-hidden />
                {title}
              </TabsTrigger>
            ))}
          </TabsList>
          <div className="mt-4 text-sm leading-7 text-muted-foreground">
            {ar
              ? "لقطات من محاكي Android 15 ببيانات تجريبية."
              : "Captured on an Android 15 emulator with fictional data."}
          </div>
        </div>
        {screens.map(({ key, alt }) => (
          <TabsContent
            value={key}
            key={key}
            className="mx-auto w-full max-w-64 rounded-[2rem] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
          >
            <Image
              src={"/screens/" + key + "-" + lang + ".png"}
              width={1080}
              height={2400}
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
