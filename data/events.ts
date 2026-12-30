import { business } from "@/lib/comins-township";
import { timeText } from "@/lib/dates";

const { park } = business;

// The three that come every year. cominstwp.com, events.html, boney.html and christmas.html, 2026-12-30.
export const PICNIC = { title: "Picnic @ Boney Night", potluck: timeText("18:00"), music: timeText("19:00") };
export const HARVEST = { title: "Harvest Festival", month: "September", from: "noon" };
export const CHRISTMAS = { title: "Christmas in Fairview", month: "December", from: timeText("17:30") };

export type Event = { when: string; title: string; about: string };

/** The yearly ones, by month: only 2026's dates are out. */
export const eventsNow = async (): Promise<Event[]> => [
  { when: "Summer", title: PICNIC.title, about: `Potluck at ${PICNIC.potluck} and music at ${PICNIC.music}, once a month at ${park.name}.` },
  { when: HARVEST.month, title: HARVEST.title, about: `At ${park.name}, from ${HARVEST.from}. The turkey picks corn or wheat to predict the winter.` },
  { when: CHRISTMAS.month, title: CHRISTMAS.title, about: "The tree lighting, and the winners of the holiday lighting contest." },
];

export type Month = { month: string; events: { title: string; about?: string }[] };

const picnic = { title: PICNIC.title, about: `Potluck at ${PICNIC.potluck}, music at ${PICNIC.music}` };

/** The 2026 calendar, without its dates. cominstwp.com, 2026 Calendar of Events.pdf and events.html, 2026-12-30. */
export const calendarNow = async (): Promise<Month[]> => [
  { month: "May", events: [{ title: "Pancake breakfast", about: "Steiner Museum" }, { title: "Recreations Shop yard sale", about: `From ${timeText("09:30")}` }, picnic] },
  // The calendar has it at Mio School and events.html at Fairview School, so the page names neither.
  { month: "June", events: [{ title: "Project Connect", about: `${timeText("16:00")} to ${timeText("18:00")}` }, { title: "Au Sable Valley Triathlon" }, picnic] },
  { month: "July", events: [{ title: "Chicken BBQ fundraiser", about: `Fourth of July, downtown Fairview, from ${timeText("09:30")}` }, picnic] },
  { month: "August", events: [{ title: "SummerFest", about: `Wellspring Lutheran Services, ${timeText("11:30")} to ${timeText("14:00")}` }, picnic] },
  { month: HARVEST.month, events: [{ title: HARVEST.title, about: `${park.name}, from ${HARVEST.from}` }] },
  { month: CHRISTMAS.month, events: [{ title: CHRISTMAS.title, about: `Tree lighting and VIP sale from ${CHRISTMAS.from}` }] },
];
