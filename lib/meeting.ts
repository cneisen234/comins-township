export type Meeting = {
  /** "2027-01-26" */
  day: string;
  /** "18:00" */
  time: string;
  who: string;
  what: string;
  where: string;
};

export const NO_DATES = "The next dates aren’t posted yet.";

/** The ones that haven't been, the soonest first. `today` is the day it is where the township is. */
export const comingUp = (all: Meeting[], today: string) => all.filter((m) => m.day >= today).sort((a, b) => a.day.localeCompare(b.day));
