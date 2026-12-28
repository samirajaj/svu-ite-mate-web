"use client";
import { useState } from "react";
import { ArrowDown, Clock3, Eraser } from "lucide-react";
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
    <div className="rounded-3xl border bg-card p-5 text-card-foreground shadow-sm sm:p-8">
      <div className="flex items-center gap-3">
        <Clock3 className="size-6 text-primary" aria-hidden />
        <h2 className="text-xl font-semibold">
          {ar ? "متى يبدأ امتحاني؟" : "When does my exam start?"}
        </h2>
      </div>
      <div className="mt-3 text-sm leading-7 text-muted-foreground">
        {ar
          ? "استخدم الأداة فقط إذا نصّ إعلان فصلك على توقيت سورية."
          : "Use this only if your term notice specifies Syrian time."}
      </div>
      <Field className="mt-6 min-w-0 gap-2">
        <FieldLabel htmlFor="source">
          {ar ? "التاريخ والوقت في دمشق" : "Date and time in Damascus"}
        </FieldLabel>
        <Input
          id="source"
          disabled={!hydrated}
          type="datetime-local"
          dir="ltr"
          min="2000-01-01T00:00"
          max="2099-12-31T23:59"
          className="h-12 min-w-0 px-3"
          value={time}
          onChange={(e) => {
            setTime(e.target.value);
            setZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
          }}
        />
      </Field>
      <div className="flex h-12 items-center gap-2">
        <ArrowDown aria-hidden className="size-4 text-primary" />
        <div className="text-sm text-muted-foreground">
          {ar ? "بحسب توقيت جهازك" : "Your device time"}
        </div>
      </div>
      <div
        role="status"
        aria-live="polite"
        className="flex min-h-24 flex-col justify-center gap-1 rounded-xl bg-secondary px-4 py-3"
      >
        <div className="text-base font-semibold leading-7">
          {!hydrated
            ? ar
              ? "يتطلب تحويل التوقيت تفعيل JavaScript على جهازك."
              : "Enable JavaScript for local time conversion."
            : !time
              ? ar
                ? "أدخل موعداً لرؤية توقيتك المحلي"
                : "Enter a date to see your local time"
              : (result ??
                (ar ? "تحقّق من التاريخ والوقت" : "Check the date and time"))}
        </div>
        {result && (
          <div dir="ltr" className="text-sm text-muted-foreground">
            {zone}
          </div>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <div className="text-xs leading-6 text-muted-foreground">
          {ar ? "الحساب على جهازك فقط" : "Calculated on this device"}
        </div>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="size-12"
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
    </div>
  );
}
