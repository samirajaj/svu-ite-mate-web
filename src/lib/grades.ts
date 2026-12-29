// Both the mark and its percentage weight are represented in hundredths.
// ITE art. 13 and SVU art. 32. See docs/assessment.md for applicability.
export const policy = {
  target: 60,
  minimum: 40,
  maximumWeight: 30,
} as const;

function parseHundredths(text: string) {
  const normalized = text
    .trim()
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x660))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x6f0))
    .replace(/[٫,،]/g, ".");
  if (!/^\d{1,3}(?:\.\d{1,2})?$/.test(normalized)) return null;
  const [whole, fraction = ""] = normalized.split(".");
  return Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
}

export function examTarget(markText: string, weightText: string) {
  const mark = parseHundredths(markText);
  const weight = parseHundredths(weightText);
  const invalidMark = !!markText.trim() && (mark === null || mark > 10000);
  const invalidWeight =
    !!weightText.trim() &&
    (weight === null || weight <= 0 || weight > policy.maximumWeight * 100);
  if (invalidMark || invalidWeight)
    return { state: "invalid", invalidMark, invalidWeight } as const;
  if (mark === null || weight === null) return { state: "empty" } as const;
  if (mark < policy.minimum * 100) return { state: "below-minimum" } as const;

  // Round the required exam mark UP only at the last step. No course rounding or assistance.
  const examWeight = 10000 - weight;
  const required = Math.max(
    policy.minimum * 100,
    Math.ceil((policy.target * 100 * 10000 - mark * weight) / examWeight),
  );
  return {
    state: "ready",
    exam: required / 100,
    whole: Math.ceil(required / 100),
    examWeight: examWeight / 100,
    coursework: (mark * weight) / 1000000,
  } as const;
}
