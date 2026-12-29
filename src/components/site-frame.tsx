import Image from "next/image";
import { PublicLink } from "@/components/public-link";
import {
  ArrowUp,
  Calculator,
  CircleHelp,
  History,
  Globe,
  Download,
  UserRound,
  Home,
  MessageCircle,
  Menu,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { Popover, PopoverTrigger, PopoverClose } from "@/components/ui/popover";
import { NavigationPanel } from "@/components/navigation-panel";
import { Controls } from "@/components/preferences";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { productionOrigin } from "@/lib/origin";
import { type Locale, repo, maintainer, androidDownload } from "@/lib/locale";

export function IconLink({
  href,
  label,
  icon: Icon,
  variant = "ghost",
}: {
  href: string;
  label: string;
  icon: LucideIcon;
  variant?: "ghost" | "outline";
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          size="icon"
          variant={variant}
          className="size-11 shrink-0 text-primary data-[variant=outline]:size-12 data-[variant=outline]:border-brass"
          asChild
        >
          <PublicLink href={href} aria-label={label}>
            <Icon className="size-5" aria-hidden />
          </PublicLink>
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

export function SiteFrame({
  children,
  lang,
  centers = false,
}: {
  children: React.ReactNode;
  lang: Locale;
  centers?: boolean;
}) {
  const ar = lang === "ar";
  const root = "/" + lang;
  const base = centers ? root : "";
  const navLabel = ar ? "روابط سريعة" : "Quick links";
  const links = [
    ...(centers
      ? [{ href: root, icon: Home, label: ar ? "الرئيسية" : "Home" }]
      : []),
    {
      href: base + "#preview",
      icon: Smartphone,
      label: ar ? "التطبيق" : "App",
    },
    {
      href: base + "#calculator",
      icon: Calculator,
      label: ar ? "حاسبة النجاح" : "Grade calculator",
    },
    {
      href: base + "#questions",
      icon: CircleHelp,
      label: ar ? "أسئلة شائعة" : "Common questions",
    },
  ];
  return (
    <>
      <div id="top" />
      <Button
        asChild
        className="absolute start-4 top-2 z-50 -translate-y-20 focus-visible:translate-y-0"
      >
        <PublicLink href="#main">
          {ar ? "تخطَّ إلى المحتوى" : "Skip to content"}
        </PublicLink>
      </Button>
      <header className="sticky top-0 z-40 border-b-2 border-brass bg-card">
        <div className="mx-auto flex min-h-16 sm:min-h-[4.5rem] max-w-7xl items-center justify-between gap-2 px-4 sm:px-10">
          <PublicLink
            dir="ltr"
            href={root}
            className="flex min-h-12 items-center gap-2.5 rounded-sm text-primary outline-offset-4"
            aria-label={ar ? "SVU ITE Mate · الرئيسية" : "SVU ITE Mate · Home"}
          >
            <Image
              src="/brand/signature.png"
              width={266}
              height={294}
              alt=""
              unoptimized
              className="h-auto w-7 dark:rounded-sm dark:bg-white dark:p-0.5 sm:w-8"
            />
            <Separator
              orientation="vertical"
              className="data-vertical:self-center bg-brass data-vertical:h-6"
            />
            <div className="font-display text-base font-bold sm:text-lg">
              ITE Mate
            </div>
          </PublicLink>
          <div data-share-exclude className="flex items-center gap-1">
            <nav
              className="hidden items-center gap-1 sm:flex"
              aria-label={navLabel}
            >
              {links.map((link) => (
                <IconLink key={link.href} {...link} />
              ))}
              <Separator
                orientation="vertical"
                className="mx-3 data-vertical:self-center data-vertical:h-6"
              />
            </nav>
            <Popover>
              <Tooltip>
                <TooltipTrigger asChild>
                  <PopoverTrigger asChild>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="size-11 text-primary sm:hidden"
                      aria-label={navLabel}
                    >
                      <Menu className="size-5" aria-hidden />
                    </Button>
                  </PopoverTrigger>
                </TooltipTrigger>
                <TooltipContent>{navLabel}</TooltipContent>
              </Tooltip>
              <NavigationPanel label={navLabel}>
                <nav aria-label={navLabel}>
                  {links.map(({ href, label, icon: Icon }) => (
                    <PopoverClose key={href} asChild>
                      <Button
                        asChild
                        variant="ghost"
                        className="min-h-12 w-full justify-start gap-3 px-3 text-base"
                      >
                        <PublicLink href={href}>
                          <Icon aria-hidden className="size-5 text-primary" />
                          {label}
                        </PublicLink>
                      </Button>
                    </PopoverClose>
                  ))}
                </nav>
              </NavigationPanel>
            </Popover>
            <Controls ar={ar} path={centers ? "/centers" : ""} />
          </div>
        </div>
      </header>
      {children}
      <footer className="border-t-2 border-brass bg-card">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-8 sm:px-10">
          <div className="flex flex-wrap items-center gap-6">
            <PublicLink
              href={
                ar ? "https://svuonline.org/ar" : "https://svuonline.org/en"
              }
              className="outline-offset-4"
            >
              <Image
                src="/brand/svu.png"
                className="h-auto w-32 dark:hidden"
                width={128}
                height={101}
                alt={
                  ar
                    ? "موقع الجامعة الافتراضية السورية"
                    : "Syrian Virtual University website"
                }
                unoptimized
              />
              <Image
                src="/brand/svu-dark.png"
                className="hidden h-auto w-32 dark:block"
                width={128}
                height={97}
                alt={
                  ar
                    ? "موقع الجامعة الافتراضية السورية"
                    : "Syrian Virtual University website"
                }
                unoptimized
              />
            </PublicLink>
            <div className="max-w-xs text-sm leading-7 text-muted-foreground">
              <div className="font-display font-bold text-primary">
                SVU ITE Mate
              </div>
              {ar
                ? "رفيق طلابي مستقل. راجع بوابة الجامعة لتأكيد مواعيدك ومركز امتحانك."
                : "An independent student companion. Confirm your exam times and venue in the university portal."}
              <div>
                <Button asChild variant="link" className="min-h-11 px-0">
                  <PublicLink
                    href={maintainer}
                    dir="ltr"
                    aria-label={
                      ar ? "حساب samirajaj على GitHub" : "samirajaj on GitHub"
                    }
                  >
                    <UserRound data-icon="inline-start" aria-hidden />
                    @samirajaj · GitHub
                  </PublicLink>
                </Button>
              </div>
            </div>
          </div>
          <nav
            className="flex flex-wrap items-center gap-1"
            aria-label={
              ar ? "روابط المشروع والدعم" : "Project links and support"
            }
          >
            <IconLink
              href={productionOrigin}
              icon={Globe}
              label={ar ? "موقع المشروع" : "Project website"}
            />
            <IconLink
              href={androidDownload}
              icon={Download}
              label={
                ar
                  ? "تنزيل أحدث إصدار لأندرويد"
                  : "Download the latest Android APK"
              }
            />

            <IconLink
              href={repo + "/blob/main/CHANGELOG.md"}
              icon={History}
              label={ar ? "تحديثات التطبيق" : "App updates"}
            />
            <IconLink
              href={repo + "-web/issues/new/choose"}
              icon={MessageCircle}
              label={ar ? "أرسل ملاحظاتك" : "Send feedback"}
            />
            <IconLink
              href="#top"
              icon={ArrowUp}
              label={ar ? "العودة إلى الأعلى" : "Back to top"}
            />
          </nav>
        </div>
      </footer>
    </>
  );
}

export function CentersBanner({ children }: { children: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-background text-foreground border-b">
      <div className="absolute inset-x-0 top-0 -z-10 h-72 sm:h-80 md:inset-auto md:inset-y-0 md:left-0 md:h-full md:w-[65%]">
        <Image
          src="/images/ministry.webp"
          alt=""
          fill
          preload
          unoptimized
          className="object-cover object-[30%_center]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-background from-10% via-background/10 via-44% to-transparent md:bg-linear-to-l md:from-19% md:via-background/75 md:via-29% md:to-56%" />
      </div>
      <div className="mx-auto grid max-w-7xl grid-cols-1 px-6 pt-64 pb-10 sm:px-10 sm:pt-72 md:min-h-[29rem] md:items-center md:py-14 lg:min-h-[33rem]">
        <div className="ml-auto w-full md:w-[47%]">
          <div className="mb-5 hidden h-1 w-14 bg-brass md:block" aria-hidden />
          {children}
        </div>
      </div>
    </section>
  );
}
