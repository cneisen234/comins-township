"use client";

import type { WeekHours } from "@/lib/hours";
import { useOpen } from "./use-open";

/** Whether they're open right now, in words. */
export function OpenStatus({ hours }: { hours: WeekHours }) {
  const status = useOpen(hours);
  return (
    <p data-open-status data-open={status?.isOpen}>
      {status?.words}
    </p>
  );
}
