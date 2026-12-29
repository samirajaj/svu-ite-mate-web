import type { MetadataRoute } from "next";
import { appName } from "@/lib/metadata";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: appName,
    short_name: appName,
    description:
      "دليل طالب الهندسة المعلوماتية في الجامعة الافتراضية السورية لمواعيد الامتحانات ومراكز النفاذ.",
    lang: "ar",
    dir: "rtl",
    start_url: "/ar",
    scope: "/",
    display: "browser",
    background_color: "white",
    theme_color: "white",
    categories: ["education"],
    icons: [192, 512].map((size) => ({
      src: `/brand/icon-${size}.png`,
      sizes: `${size}x${size}`,
      type: "image/png",
      purpose: "any",
    })),
  };
}
