import { choice, day, email, longText, optional, phone, text, time, yesNo } from "@/lib/checks";
import { dayOf } from "@/lib/dates";
import type { Fee } from "@/lib/fee";

/** Who rents the hall, and what it costs them. cominstwp.com, hall.html and policy 110, revised April 25, 2023. */
export const RENTERS = {
  resident: { what: "Township resident", cents: 5000 },
  group: { what: "Township business, church or school", cents: 5000 },
  nonprofit: { what: "Non-profit organization", cents: 5000 },
  outsider: { what: "Non-resident", cents: 12500 },
  outsideGroup: { what: "Non-resident business, church or school", cents: 12500 },
  exempt: { what: "Funeral dinner, benefit dinner or community service event", cents: 0 },
} satisfies Record<string, Fee>;

type Renter = keyof typeof RENTERS;

const words = Object.fromEntries(Object.entries(RENTERS).map(([key, { what }]) => [key, what])) as Record<Renter, string>;

/** When the hall is opened, unless they ask for earlier. Policy 109. */
export const HALL_OPENS = "08:00";

export const rental = {
  name: "rental",
  checks: {
    renter: choice("who’s renting", words),
    day: day("the day you’d like", () => ({ least: dayOf(new Date()) })),
    event: text("what it’s for"),
    earlySetup: yesNo,
    opens: optional(time("a time", () => ({ most: HALL_OPENS }))),
    name: text("your name"),
    phone: phone("your phone number"),
    email: email("your email address"),
    message: optional(longText("your message")),
  },
};
