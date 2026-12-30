// Opening hours: how they're written, and whether they're open at a given minute.

import { timeText } from "@/lib/dates";

/**
 * By day, Sunday is 0, in hours after midnight: 9.5 is 9:30 AM, 24 is midnight at the end of the day. Null is closed.
 * Pilot Light keeps them the same way.
 */
export type WeekHours = Record<string, { open: number; close: number } | null>;

export const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const HOUR = 60;
const DAY = 24 * HOUR;
const WEEK = DAYS.length * DAY;

const clock = (minutes: number) => timeText(`${Math.floor((minutes % DAY) / HOUR)}:${String(minutes % HOUR).padStart(2, "0")}`);

/** From and to, in minutes since Sunday began. */
type Stretch = { from: number; to: number };

function stretchOn(hours: WeekHours, day: number): Stretch | null {
  const h = hours[day];
  return h && { from: day * DAY + Math.round(h.open * HOUR), to: day * DAY + Math.round(h.close * HOUR) };
}

/** "9 AM–5 PM", which never parts at the end of a line, or "Closed". */
export function hoursOn(hours: WeekHours, day: number): string {
  const h = stretchOn(hours, day);
  return h ? `${clock(h.from)}\u2060–\u2060${clock(h.to)}` : "Closed";
}

/** Every time they're open in a week. One that runs through midnight is one stretch. */
function stretches(hours: WeekHours): Stretch[] {
  const all: Stretch[] = [];
  for (let day = 0; day < DAYS.length; day++) {
    const today = stretchOn(hours, day);
    const before = all.at(-1);
    if (today && before?.to === today.from) before.to = today.to;
    else if (today) all.push(today);
  }
  const first = all[0];
  const last = all.at(-1);
  if (first && last && first !== last && first.from === 0 && last.to === WEEK) {
    last.to += first.to;
    all.shift();
  }
  return all;
}

/** Whether they're open at that minute of the week, since Sunday began. */
export const isOpenAt = (hours: WeekHours, minute: number) => stretches(hours).some(({ from, to }) => (minute >= from && minute < to) || minute + WEEK < to);

/**
 * "Open until 5 PM", or "Closed. Opens Tuesday at 9 AM". `now` is in minutes since Sunday began, and so is `at`: now when
 * they're open, or when they open next.
 */
export function openNow(hours: WeekHours, now: number): { isOpen: boolean; words: string; at: number } {
  const all = stretches(hours);
  const current = all.find(({ from, to }) => (now >= from && now < to) || now + WEEK < to);
  if (current) return { isOpen: true, at: now, words: current.to - current.from >= WEEK ? "Open 24 hours" : `Open until ${clock(current.to)}` };
  if (!all.length) return { isOpen: false, at: now, words: "Closed" };

  const opens = now + Math.min(...all.map(({ from }) => (from - now + WEEK) % WEEK));
  const daysAway = Math.floor(opens / DAY) - Math.floor(now / DAY);
  const when = daysAway === 0 ? "" : daysAway === 1 ? "tomorrow " : `${DAYS[Math.floor(opens / DAY) % DAYS.length]} `;
  return { isOpen: false, at: opens % WEEK, words: `Closed. Opens ${when}at ${clock(opens)}` };
}
