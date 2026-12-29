"use client";

import { useRef, type ReactNode } from "react";
import { PopoverContent } from "@/components/ui/popover";

export function NavigationPanel({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const navigating = useRef(false);
  return (
    <PopoverContent
      aria-label={label}
      collisionPadding={16}
      sideOffset={8}
      className="w-56 p-1.5 sm:hidden"
      onClickCapture={(event) => {
        navigating.current =
          event.target instanceof Element && !!event.target.closest("a[href]");
      }}
      onCloseAutoFocus={(event) => {
        // Returning focus to the trigger after a fragment navigation scrolls back to the header.
        if (navigating.current) event.preventDefault();
        navigating.current = false;
      }}
    >
      {children}
    </PopoverContent>
  );
}
