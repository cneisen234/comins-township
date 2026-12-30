import { choice, phone, text } from "@/lib/checks";
import { timeText } from "@/lib/dates";

// cominstwp.com, christmas.html, 2026-12-30.

export const CATEGORIES = {
  star: { title: "Shining Star", about: "The largest light display." },
  creative: { title: "Creativity Over Quantity", about: "What you can do with what you have." },
};

/** In each category, in cents. */
export const PRIZES = { first: 10000, second: 5000, third: 2500 };

export const CONTEST_RULES = [
  "You live and decorate in Comins Township.",
  `Your lights are on from dusk to ${timeText("22:00")}, December 1 to 25.`,
  "Please don’t greet the judges or invite them in, or you risk being disqualified.",
];

export const LAST_CONTEST = `In 2026, sign-up closed November 29, and lights had to be on by ${timeText("17:00")} on November 30.`;

/** Someone may be on the light map without entering. */
export const ENTRIES = {
  star: `Enter ${CATEGORIES.star.title}`,
  creative: `Enter ${CATEGORIES.creative.title}`,
  map: "Only be on the light map",
};

export const contest = {
  name: "contest",
  checks: {
    entry: choice("what you’d like to do", ENTRIES),
    name: text("your name"),
    street: text("the address of your lights"),
    phone: phone("your phone number"),
  },
};
