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
export const site = publicOrigin(process.env.SITE_URL);
export const repo = "https://github.com/samirajaj/svu-ite-mate";
export const answers = {
  ar: [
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
        "انسخ الجدول بدءاً من عناوين الأعمدة، دون بيانات حسابك. اختر «استيراد جدول» على هاتفك وحدّد نوع التقرير. يدعم التطبيق حالياً My Classes وExam Time Table وAssessment. راجع المواعيد والشُّعب قبل حفظ ما تختاره.",
    },
    {
      id: "time",
      question: "هل يحدد رمز الفصل سنة الامتحان؟",
      answer:
        "لا. بدأت امتحانات فصل S24 للمجموعة التي تضم الهندسة المعلوماتية في 15 آذار 2025. استخدم التاريخ الكامل في جدولك الشخصي وتحقّق من التوقيت في إعلان فصلك.",
      source: "https://svuonline.org/ar/news/7835",
      label: "إعلان الجامعة لفصل S24",
    },
    {
      id: "privacy",
      question: "أين تُحفظ بياناتي؟",
      answer:
        "تبقى المقررات والمواعيد على هاتفك. لا يحفظ التطبيق النص المنسوخ أو العلامات، وبيانات المدرّسين اختيارية. قد تفقد سجلاتك عند حذف التطبيق، فالنسخ الاحتياطي غير متاح بعد.",
    },
    {
      id: "download",
      question: "هل يمكنني تنزيل التطبيق الآن؟",
      answer:
        "التطبيق قيد التطوير لنظام Android. تتوفّر الشيفرة على GitHub، ولم ننشر نسخة تثبيت معتمدة بعد.",
      source: repo + "/blob/main/CHANGELOG.md",
      label: "سجل تغييرات التطبيق",
    },
  ],
  en: [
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
      id: "time",
      question: "Does the term code tell me the exam year?",
      answer:
        "No. S24 exams for the group including ITE began on 15 March 2025. Use the full date in your timetable and check the time zone in your term notice.",
      source: "https://svuonline.org/ar/news/7835",
      label: "SVU notice for S24",
    },
    {
      id: "privacy",
      question: "Where are my records stored?",
      answer:
        "Courses and dates stay on your phone. The app discards pasted text and grades. Instructor details are optional. Removing the app may erase your records. Backups are not available yet.",
    },
    {
      id: "download",
      question: "Can I install the app now?",
      answer:
        "The Android app is in development. The source is available on GitHub. There is no verified installer yet.",
      source: repo + "/blob/main/CHANGELOG.md",
      label: "App changelog",
    },
  ],
} as const;
