"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

type PublicLinkProps = Omit<
  ComponentProps<typeof Link>,
  "href" | "onNavigate" | "prefetch"
> & {
  href: string;
};

export function PublicLink({ href, ...props }: PublicLinkProps) {
  // Each static document owns its canonical and language links. Loading a fresh
  // document avoids retaining the previous head during early client navigation.
  // Leave fragments, modified clicks and external links to Next.js and the browser.
  const localPage = /^\/(ar|en)(?:\/centers)?(?:#|$)/.test(href);
  return (
    <Link
      {...props}
      href={href}
      prefetch={false}
      onNavigate={(event) => {
        if (!localPage || href.split("#")[0] === window.location.pathname)
          return;
        event.preventDefault();
        window.location.assign(href);
      }}
    />
  );
}
