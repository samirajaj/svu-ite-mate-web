"use client";
import { ThemeProvider, useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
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
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <DirectionProvider dir={dir}>
        <TooltipProvider>{children}</TooltipProvider>
      </DirectionProvider>
    </ThemeProvider>
  );
}
const subscribe = () => () => {};
export function Controls({ ar }: { ar: boolean }) {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const current = mounted ? theme : "system";
  const next =
    current === "dark" ? "light" : current === "light" ? "system" : "dark";
  const names = ar
    ? { dark: "المظهر الداكن", light: "المظهر الفاتح", system: "مظهر النظام" }
    : { dark: "Dark mode", light: "Light mode", system: "System appearance" };
  const language = ar ? "English" : "العربية";
  const Icon = next === "dark" ? Moon : next === "light" ? Sun : Monitor;
  return (
    <div className="flex items-center gap-1">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button asChild size="icon" className="size-12" variant="ghost">
            <Link
              href={ar ? "/en" : "/ar"}
              aria-label={language}
              lang={ar ? "en" : "ar"}
            >
              <Languages aria-hidden />
            </Link>
          </Button>
        </TooltipTrigger>
        <TooltipContent>{language}</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            size="icon"
            className="size-12"
            variant="ghost"
            aria-label={names[next]}
            onClick={() => setTheme(next)}
          >
            <Icon aria-hidden />
          </Button>
        </TooltipTrigger>
        <TooltipContent>{names[next]}</TooltipContent>
      </Tooltip>
    </div>
  );
}
