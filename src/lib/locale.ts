import { publicOrigin } from "./origin";
import { notFound } from "next/navigation";
export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];
export type Route = { params: Promise<{ lang: string }> };
export async function language(params: Route["params"]): Promise<Locale> {
  const { lang } = await params;
  if (lang !== "ar" && lang !== "en") notFound();
  return lang;
}
export const site = publicOrigin(process.env.SITE_URL, process.env.VERCEL_ENV);
export const maintainer = "https://github.com/samirajaj";
export const repo = maintainer + "/svu-ite-mate";
export const latestRelease = repo + "/releases/latest";
export const androidDownload = latestRelease + "/download/SVU-ITE-Mate.apk";
export const answers = {
  ar: [
    {
      id: "install",
      question: "كيف أنزّل التطبيق وأحدّثه على Android؟",
      answer:
        "اختر «تنزيل التطبيق» لتحميل ملف SVU-ITE-Mate.apk من GitHub، ثم افتحه على هاتفك. للتحديث، ثبّت الإصدار الأحدث فوق النسخة الحالية. حذف التطبيق يزيل السجلات المحفوظة على الجهاز.",
      source: latestRelease,
      label: "تفاصيل الإصدار وبصمة الملف",
    },
    {
      id: "account",
      question: "هل أحتاج إلى حساب جامعي لاستخدام التطبيق؟",
      answer:
        "لا. يمكنك إضافة المقررات والمواعيد يدوياً دون تسجيل الدخول. لا يطلب التطبيق كلمة مرور الجامعة أو رمز التحقق.",
    },
    {
      id: "import",
      question: "كيف أنقل جدولي من بوابة الجامعة إلى التطبيق؟",
      answer:
        "انسخ الجدول بدءاً من عناوين الأعمدة، دون بيانات حسابك. اختر «استيراد جدول» على هاتفك وحدّد نوع التقرير. يدعم التطبيق My Classes وExam Time Table وAssessment. راجع المواعيد والشُّعب قبل حفظ ما تختاره.",
    },
    {
      id: "grades",
      question: "كيف أحسب علامة الامتحان المطلوبة للنجاح؟",
      answer:
        "في مقرر يشترط 60 من 100، اطرح مساهمة الأعمال من 60 واقسم الباقي على وزن الامتحان ككسر عشري. إذا حصلت على 80 في وظيفة وزنها 30%، فأنت تحتاج إلى 51.43 من 100 في امتحان وزنه 70% قبل الجبر. يجب تحقيق الحد الأدنى لكل جزء.",
      source: "https://svuonline.org/ar/program/ite",
      label: "نظام تقييم مقررات ITE",
    },
    {
      id: "privacy",
      question: "أين تُحفظ بياناتي؟",
      answer:
        "تبقى المقررات والمواعيد على هاتفك. يُحفظ اسم المدرّس وبيانات التواصل فقط إذا اخترت ذلك. احتفظ بنسخة من جداولك الأصلية، فقد تفقد السجلات عند حذف التطبيق.",
    },
    {
      id: "assignments",
      question: "كيف أتابع تسليم الوظائف؟",
      answer:
        "أضف موعد الوظيفة إلى مقررها، ثم سجّل تسليمها من جدولك بعد رفعها على منصة الجامعة. تسجيل التسليم في التطبيق لا يرسل الملف إلى الجامعة.",
    },
  ],
  en: [
    {
      id: "install",
      question: "How do I install and update the Android app?",
      answer:
        "Choose Download app to get SVU-ITE-Mate.apk from GitHub. Open the file on your phone. To update, install the latest version over the existing app. Uninstalling removes locally saved records.",
      source: latestRelease,
      label: "Release notes and checksum",
    },
    {
      id: "account",
      question: "Do I need a university account to use the app?",
      answer:
        "No. Enter courses and dates manually without signing in. The app does not ask for your university password or verification code.",
    },
    {
      id: "import",
      question: "How do I copy my schedule from the SVU portal?",
      answer:
        "Copy the table from its column headings, leaving out account details. Choose Import a table on your phone and select My Classes, Exam Time Table or Assessment. Review the dates and sections before saving selected rows.",
    },
    {
      id: "grades",
      question: "How do I calculate the exam mark I need to pass?",
      answer:
        "For a course requiring 60 overall, subtract your weighted coursework contribution from 60 and divide by the exam weight as a decimal. An 80 on coursework worth 30% requires 51.43 out of 100 on a 70% exam before rounding. Both component minimums also apply.",
      source: "https://svuonline.org/en/program/ite",
      label: "ITE assessment rules",
    },
    {
      id: "privacy",
      question: "Where are my records stored?",
      answer:
        "Courses and dates stay on your phone. Instructor names and contacts are saved only if you choose. Keep your original timetables, as removing the app can erase saved records.",
    },
    {
      id: "assignments",
      question: "How can I track my assignments?",
      answer:
        "Add a deadline to the course, then mark the assignment as submitted after uploading it to the university platform. Marking it in the app does not upload your work.",
    },
  ],
} as const;
