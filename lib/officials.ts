import { DAYS, hoursOn, isOpenAt, type WeekHours } from "@/lib/hours";
import { listed } from "@/lib/format";
import type { Link } from "@/lib/pages";

export type Official = {
  name: string;
  title: "Supervisor" | "Clerk" | "Treasurer";
  hours: WeekHours;
  /** On the office's phone. */
  extension: number;
  /** What people see them about, each a link to it. */
  handles: Link[];
  /** When to see them outside those hours. */
  otherwise?: string;
};

/** "Tuesday and Thursday, 9 AM–12 PM", and another for days with other hours. */
export function hoursInWords(hours: WeekHours): string[] {
  const byTime = Map.groupBy(Object.keys(hours), (day) => hoursOn(hours, Number(day)));
  return [...byTime].map(([time, days]) => `${listed(days.map((d) => DAYS[Number(d)]))}, ${time}`);
}

/** When at least one of them is in. Their hours on a day always overlap or stand alone. */
export function officeHours(officials: Official[]): WeekHours {
  const week: WeekHours = {};
  for (const [day, h] of officials.flatMap((o) => Object.entries(o.hours))) {
    const so = week[day];
    if (h) week[day] = so ? { open: Math.min(so.open, h.open), close: Math.max(so.close, h.close) } : h;
  }
  return week;
}

/** "Amanda Barajas, Clerk, and Kevin Salsbury, Treasurer". `minute` is in minutes since Sunday began. */
export const whoIsIn = (officials: Official[], minute: number) => {
  const there = officials.filter((o) => isOpenAt(o.hours, minute));
  return { names: listed(there.map((o) => `${o.name}, ${o.title},`)), several: there.length > 1 };
};
