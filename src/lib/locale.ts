import { notFound } from "next/navigation";
export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];
export type Route = { params: Promise<{ lang: string }> };
export async function language(params: Route["params"]): Promise<Locale> {
  const { lang } = await params;
  if (lang !== "ar" && lang !== "en") notFound();
  return lang;
}
export const site = process.env.SITE_URL
  ? new URL(process.env.SITE_URL).origin
  : undefined;
export const repo = "https://github.com/samirajaj/svu-ite-mate";
export const answers = {
  ar: [
    [
      "هل أحتاج إلى حساب جامعي لاستخدام التطبيق؟",
      "لا. يمكنك إدخال مقرراتك ومواعيدك بنفسك دون تسجيل الدخول. لا يحتاج التطبيق إلى كلمة المرور أو رمز التحقق.",
    ],
    [
      "هل يحدد رمز الفصل سنة الامتحان؟",
      "لا. بدأت امتحانات فصل S24 للمجموعة التي تضم الهندسة المعلوماتية في 15 آذار 2025. راجع التاريخ الكامل في جدولك الشخصي.",
    ],
    [
      "هل يمكنني تنزيل التطبيق الآن؟",
      "التطبيق قيد التطوير لنظام Android. الشيفرة متاحة على GitHub، ولم ننشر نسخة تثبيت معتمدة بعد.",
    ],
  ],
  en: [
    [
      "Do I need a university account?",
      "No. Enter courses and dates yourself without signing in. The app does not need your university password or verification code.",
    ],
    [
      "Does the term code tell me the exam year?",
      "No. S24 exams for the group including ITE began on 15 March 2025. Check the full date on your personal timetable.",
    ],
    [
      "Can I install the app now?",
      "The Android app is in development. The source is available on GitHub. There is no verified installer yet.",
    ],
  ],
} as const;
