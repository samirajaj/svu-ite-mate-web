"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calculator, Eraser, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { examTarget, policy } from "@/lib/grades";
import { useHydrated } from "@/lib/use-hydrated";

const regulations =
  "https://svuonline.org/sites/default/files/decisions/اللائحة%20الداخلية%20للجامعة%20م.pdf#page=8";

export function GradeCalculator({ ar }: { ar: boolean }) {
  const hydrated = useHydrated();
  const input = useRef<HTMLInputElement>(null);
  const [mark, setMark] = useState("");
  const [split, setSplit] = useState("30");
  const [other, setOther] = useState("");
  const weight = split === "custom" ? other : split;
  const result = examTarget(mark, weight);
  const markError = result.state === "invalid" && result.invalidMark;
  const weightError = result.state === "invalid" && result.invalidWeight;
  const clear = ar ? "مسح العلامة" : "Clear mark";
  const number = new Intl.NumberFormat(ar ? "ar-SY" : "en-GB", {
    maximumFractionDigits: 2,
  });
  const format = (value: number) => number.format(value);
  const weightLabel = ar
    ? "وزن الأعمال والامتحان"
    : "Coursework and exam weights";
  return (
    <section
      id="calculator"
      aria-labelledby="calculator-heading"
      className="scroll-mt-[4.125rem] border-y sm:scroll-mt-[4.625rem] bg-secondary/60"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-6 px-5 py-8 sm:px-10 sm:py-16 md:grid-cols-[1fr_1.1fr] md:gap-x-14 md:gap-y-3">
        <div>
          <div className="flex items-center gap-3 text-sm font-semibold text-gold">
            <Calculator aria-hidden className="size-5" />
            {ar ? "حاسبة النجاح · ITE" : "ITE grade calculator"}
          </div>
          <h2
            id="calculator-heading"
            className="mt-2 text-balance text-3xl leading-snug text-primary sm:text-4xl sm:leading-snug"
          >
            {ar
              ? "كم أحتاج في الامتحان لأنجح؟"
              : "What exam mark do I need to pass?"}
          </h2>
          <div className="mt-3 max-w-md leading-7">
            {ar
              ? "أدخل علامة الوظيفة من 100، أو محصّلة الأعمال إذا كان لديك أكثر من وظيفة. اختر التوزيع المعتمد لمقررك."
              : "Enter your assignment or combined coursework mark out of 100. Choose the weights in your course syllabus."}
          </div>
        </div>
        <FieldGroup className="min-w-0 gap-5 md:col-start-2 md:row-span-2 md:row-start-1">
          <Field data-invalid={markError}>
            <FieldLabel htmlFor="coursework" className="text-base">
              {ar
                ? "علامة الوظيفة أو الأعمال"
                : "Assignment or coursework mark"}
            </FieldLabel>
            <InputGroup dir="ltr" className="h-13 bg-card">
              <InputGroupInput
                ref={input}
                id="coursework"
                name="coursework"
                inputMode="decimal"
                autoComplete="off"
                spellCheck={false}
                disabled={!hydrated}
                value={mark}
                onChange={(e) => setMark(e.target.value)}
                aria-invalid={markError}
                aria-describedby={markError ? "mark-error" : undefined}
                placeholder={ar ? "مثلاً ٨٠…" : "e.g. 80…"}
                className="h-full min-w-0 text-base md:text-base"
              />
              <InputGroupAddon align="inline-end">
                <InputGroupText>/ 100</InputGroupText>
                {mark && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <InputGroupButton
                        size="icon-sm"
                        className="size-11"
                        aria-label={clear}
                        onClick={() => {
                          setMark("");
                          input.current?.focus();
                        }}
                      >
                        <Eraser aria-hidden className="size-5" />
                      </InputGroupButton>
                    </TooltipTrigger>
                    <TooltipContent>{clear}</TooltipContent>
                  </Tooltip>
                )}
              </InputGroupAddon>
            </InputGroup>
            {markError && (
              <FieldError id="mark-error">
                {ar
                  ? "أدخل رقمًا من 0 إلى 100 بمنزلتين عشريتين على الأكثر."
                  : "Use a number from 0 to 100 with up to two decimal places."}
              </FieldError>
            )}
          </Field>
          <Field>
            <FieldLabel htmlFor="split" className="text-base">
              {weightLabel}
            </FieldLabel>
            <Select
              value={split}
              onValueChange={setSplit}
              disabled={!hydrated}
              dir={ar ? "rtl" : "ltr"}
            >
              <SelectTrigger
                id="split"
                className="min-h-12 w-full bg-card text-base"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent position="popper">
                <SelectGroup>
                  {[30, 25, 20].map((w) => (
                    <SelectItem key={w} value={String(w)} className="min-h-11">
                      {ar
                        ? `أعمال ${w}% · امتحان ${100 - w}%`
                        : `${w}% coursework · ${100 - w}% exam`}
                    </SelectItem>
                  ))}
                  <SelectItem value="custom" className="min-h-11">
                    {ar ? "توزيع آخر" : "Other weights"}
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
          {split === "custom" && (
            <Field data-invalid={weightError}>
              <FieldLabel htmlFor="weight">
                {ar ? "وزن الأعمال من علامة المقرر" : "Coursework weight"}
              </FieldLabel>
              <InputGroup className="h-12 bg-card" dir="ltr">
                <InputGroupInput
                  id="weight"
                  name="weight"
                  inputMode="decimal"
                  autoComplete="off"
                  placeholder={ar ? "مثلاً ١٥…" : "e.g. 15…"}
                  value={other}
                  onChange={(e) => setOther(e.target.value)}
                  aria-invalid={weightError}
                  aria-describedby={weightError ? "weight-error" : undefined}
                  className="h-full md:text-base"
                />
                <InputGroupAddon align="inline-end">
                  <InputGroupText>%</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {weightError && (
                <FieldError id="weight-error">
                  {ar
                    ? "أدخل نسبة أكبر من 0 وحتى 30 بمنزلتين عشريتين على الأكثر."
                    : "Enter a percentage above 0 and up to 30 with at most two decimals."}
                </FieldError>
              )}
            </Field>
          )}
          <div
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="border-s-2 border-brass ps-4 leading-7"
          >
            {!hydrated ? (
              ar ? (
                "فعّل JavaScript لاستخدام الحاسبة."
              ) : (
                "Enable JavaScript to use the calculator."
              )
            ) : result.state === "ready" ? (
              <>
                <div className="text-sm text-muted-foreground">
                  {ar
                    ? `المطلوب في الامتحان (وزنه ${format(result.examWeight)}٪)`
                    : `Required exam mark (${format(result.examWeight)}% weight)`}
                </div>
                <div className="mt-1 flex items-baseline gap-2 text-primary">
                  <div className="text-4xl font-semibold tabular-nums">
                    {format(result.exam)}
                  </div>
                  {ar ? "من ١٠٠" : "out of 100"}
                </div>
                {result.exam !== result.whole && (
                  <div className="mt-2">
                    {ar
                      ? `استهدف ${format(result.whole)} إذا كانت علامة الامتحان عددًا صحيحًا.`
                      : `Aim for ${format(result.whole)} if the exam uses whole marks.`}
                  </div>
                )}
              </>
            ) : result.state === "below-minimum" ? (
              <div className="text-destructive">
                {ar
                  ? `علامة الأعمال أقل من ${format(policy.minimum)} من ١٠٠. لا تكفي علامة الامتحان وحدها لتحقيق شرط النجاح.`
                  : "Coursework is below 40 out of 100. The exam alone cannot meet the minimum coursework requirement."}
              </div>
            ) : result.state === "empty" ? (
              ar ? (
                "أدخل العلامة والتوزيع لتظهر نتيجة التقدير."
              ) : (
                "Enter your mark and weights to see your estimate."
              )
            ) : null}
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <LockKeyhole className="size-4 shrink-0" aria-hidden />
            {ar
              ? "تُحسب العلامة على جهازك دون حفظها."
              : "Your mark stays on this device and is never saved."}
          </div>
        </FieldGroup>
        <div className="md:col-start-1">
          {" "}
          <div className="max-w-md text-sm leading-7 text-muted-foreground">
            {ar
              ? "لمقررات الهندسة المعلوماتية العادية التي تتطلب 60 من 100، و40% على الأقل في كل من الأعمال والامتحان. لا يشمل التقدير المشاريع أو جبر الكسور أو علامات المساعدة."
              : "For ordinary ITE courses requiring 60 overall and at least 40% in each component. Estimates exclude projects, course rounding and assistance marks."}
          </div>
          <div className="flex flex-wrap items-center gap-x-5">
            <Button variant="link" asChild className="min-h-11 px-0">
              <Link
                href={
                  ar
                    ? "https://svuonline.org/ar/program/ite"
                    : "https://svuonline.org/en/program/ite"
                }
              >
                {ar ? "نظام البرنامج" : "ITE grading rules"}
                <ArrowUpRight data-icon="inline-end" aria-hidden />
              </Link>
            </Button>
            <Button variant="link" asChild className="min-h-11 px-0">
              <Link href={regulations}>
                {ar ? "المادة 32 من اللائحة" : "Article 32 (Arabic)"}
                <ArrowUpRight data-icon="inline-end" aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
