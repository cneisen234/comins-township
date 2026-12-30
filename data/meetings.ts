import { business } from "@/lib/comins-township";
import type { Meeting } from "@/lib/meeting";

const HALL = business.hall.name;

/** Who meets, and when. cominstwp.com, boarddates.html and pcdates.html, 2026-12-30. */
export const BODIES = [
  { name: "Township Board", meets: "Fourth Tuesday of the month, 6\u00a0PM" },
  { name: "Planning Commission", meets: "Second Thursday of the month, 6\u00a0PM, except\u00a0December" },
];

/** Where the meetings come in. cominstwp.com/boarddates.html, 2026-12-30, whose January date is still written as 2026. */
export const meetingsNow = async (): Promise<Meeting[]> => [
  { day: "2027-01-26", time: "18:00", who: "Township Board", what: "Regular meeting", where: HALL },
  { day: "2027-02-23", time: "18:00", who: "Township Board", what: "Budget hearing and regular meeting", where: HALL },
  { day: "2027-03-23", time: "18:00", who: "Township Board", what: "Regular meeting", where: HALL },
];
