"use client";
import { useState } from "react";
import { Clock3, Eraser } from "lucide-react";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { resolveLocalTime } from "@/shared/time";
import { useHydrated } from "@/lib/use-hydrated";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";

export function ExamClock({ ar }: { ar: boolean }) {
  const hydrated = useHydrated();
  const [time, setTime] = useState("");
  const [zone, setZone] = useState("");
  const instant = time ? resolveLocalTime(time, "Asia/Damascus") : null;
  const result =
    instant !== null && zone
      ? new Intl.DateTimeFormat(ar ? "ar-SY" : "en-GB", {
          dateStyle: "full",
          timeStyle: "short",
          timeZone: zone,
        }).format(instant)
      : null;
  return (
    <section
      id="time"
      aria-labelledby="exam-time"
      className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-12 sm:px-10 sm:py-16 md:grid-cols-[1fr_1.1fr] md:gap-14"
    >
      <div>
        <div className="flex items-center gap-3 text-primary">
          <Clock3 aria-hidden className="size-7 shrink-0 text-gold" />
          <h2
            id="exam-time"
            className="text-balance text-3xl leading-[1.5] sm:text-4xl sm:leading-snug"
          >
            {ar ? "متى يبدأ امتحاني؟" : "What time is my exam?"}
          </h2>
        </div>
        <div className="mt-3 max-w-md text-base leading-8 text-muted-foreground sm:text-lg">
          {ar
            ? "إذا كان إعلان فصلك يعتمد توقيت سورية، أدخل الموعد كما يظهر في جدول الجامعة لمعرفة الوقت في مدينتك."
            : "If your term notice uses Syrian time, enter the date and time from your university timetable to see it in your local time zone."}
        </div>
      </div>
      <div className="min-w-0">
        <Field className="min-w-0 gap-2">
          <FieldLabel htmlFor="source" className="text-base">
            {ar ? "التاريخ والوقت في دمشق" : "Date and time in Damascus"}
          </FieldLabel>
          <div className="flex items-center gap-2">
            <Input
              id="source"
              disabled={!hydrated}
              type="datetime-local"
              dir="ltr"
              min="2000-01-01T00:00"
              max="2099-12-31T23:59"
              className="h-12 min-w-0 flex-1 bg-card px-2 sm:px-4"
              value={time}
              onChange={(e) => {
                setTime(e.target.value);
                setZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
              }}
            />
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  size="icon"
                  variant="ghost"
                  className="size-11 text-primary"
                  aria-label={ar ? "مسح" : "Clear"}
                  disabled={!time}
                  onClick={() => setTime("")}
                >
                  <Eraser aria-hidden />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                {ar ? "مسح الموعد" : "Clear date and time"}
              </TooltipContent>
            </Tooltip>
          </div>
        </Field>
        <div
          className="mt-4 border-s-2 border-brass ps-4"
          role="status"
          aria-live="polite"
        >
          <div className="text-sm leading-6 text-muted-foreground">
            {ar ? "بحسب توقيت جهازك" : "Your local time"}
          </div>
          <div className="font-semibold leading-8 text-primary">
            {!hydrated
              ? ar
                ? "فعّل JavaScript في متصفحك لتحويل الموعد."
                : "Enable JavaScript in your browser to convert the time."
              : !time
                ? ar
                  ? "أدخل موعداً لعرض التوقيت المحلي"
                  : "Enter a date to see your local time"
                : (result ??
                  (ar ? "تحقّق من التاريخ والوقت" : "Check the date and time"))}
          </div>
          {result && (
            <div className="text-sm text-muted-foreground">{zone}</div>
          )}
        </div>
      </div>
    </section>
  );
}
