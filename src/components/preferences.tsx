"use client";
import { ThemeProvider, useTheme } from "next-themes";
import { useHydrated } from "@/lib/use-hydrated";
import { Moon, Sun, Monitor, Languages } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";
import { DirectionProvider } from "@/components/ui/direction";

export function Providers({
  children,
  dir,
}: {
  children: React.ReactNode;
  dir: "rtl" | "ltr";
}) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange
    >
      <DirectionProvider dir={dir}>
        <TooltipProvider>{children}</TooltipProvider>
      </DirectionProvider>
    </ThemeProvider>
  );
}
export function Controls({
  ar,
  path = "",
}: {
  ar: boolean;
  path?: "" | "/centers";
}) {
  const { theme, setTheme } = useTheme();
  const mounted = useHydrated();
  const current = mounted ? theme : "light";
  const next =
    current === "dark" ? "system" : current === "system" ? "light" : "dark";
  const names = ar
    ? { dark: "المظهر الداكن", light: "المظهر الفاتح", system: "مظهر النظام" }
    : { dark: "Dark mode", light: "Light mode", system: "System appearance" };
  const language = ar ? "English" : "العربية";
  const Icon = next === "dark" ? Moon : next === "light" ? Sun : Monitor;
  return (
    <div className="flex items-center gap-1">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            asChild
            size="icon"
            className="size-11 text-primary"
            variant="ghost"
          >
            <Link
              href={(ar ? "/en" : "/ar") + path}
              aria-label={language}
              lang={ar ? "en" : "ar"}
            >
              <Languages className="size-5" aria-hidden />
            </Link>
          </Button>
        </TooltipTrigger>
        <TooltipContent>{language}</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            size="icon"
            className="size-11 text-primary"
            variant="ghost"
            aria-label={names[next]}
            disabled={!mounted}
            onClick={() => setTheme(next)}
          >
            <Icon className="size-5" aria-hidden />
          </Button>
        </TooltipTrigger>
        <TooltipContent>{names[next]}</TooltipContent>
      </Tooltip>
    </div>
  );
}
