"use client";
import { useState, type ReactNode } from "react";
import { Accordion } from "@/components/ui/accordion";
import { useHydrated } from "@/lib/use-hydrated";

export function QuestionList({
  ids,
  children,
}: {
  ids: string[];
  children: ReactNode;
}) {
  const hydrated = useHydrated();
  const [open, setOpen] = useState(() => ids.slice(0, 1));
  // Keep every answer readable when JavaScript is unavailable.
  return (
    <Accordion
      type="multiple"
      value={hydrated ? open : ids}
      onValueChange={setOpen}
    >
      {children}
    </Accordion>
  );
}
