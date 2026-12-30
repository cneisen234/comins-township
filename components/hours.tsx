import { DAYS, hoursOn, type WeekHours } from "@/lib/hours";
import { OpenStatus } from "./open-status";

/** Open or closed, and the whole week. */
export function Hours({ hours }: { hours: WeekHours }) {
  return (
    <div>
      <h2>Office hours</h2>
      <OpenStatus hours={hours} />
      <dl className="mt-2 grid max-w-64 gap-1">
        {DAYS.map((day, i) => (
          <div key={day} className="flex justify-between gap-4">
            <dt>{day}</dt>
            <dd>{hoursOn(hours, i)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
