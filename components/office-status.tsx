"use client";

import type { WeekHours } from "@/lib/hours";
import { whoIsIn, type Official } from "@/lib/officials";
import { useOpen } from "./use-open";

/** Whether the office is open, and who's in, now or when it opens next. */
export function OfficeStatus({ hours, officials }: { hours: WeekHours; officials: Official[] }) {
  const status = useOpen(hours);
  const who = status && whoIsIn(officials, status.at);
  return (
    <div className="min-h-32">
      {status && who && (
        <>
          <p className="status">{status.words}</p>
          <p className="mt-1">{status.isOpen ? `${who.names} ${who.several ? "are" : "is"} in.` : `${who.names} will be in.`}</p>
        </>
      )}
    </div>
  );
}
