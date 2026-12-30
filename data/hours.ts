import { business } from "@/lib/comins-township";
import type { WeekHours } from "@/lib/hours";
import { officeHours } from "@/lib/officials";

/**
 * Where the hours come in. Null when they can't be read: they stand on every page, and the rest of the page must still
 * open.
 */
export const hoursNow = async (): Promise<WeekHours | null> => officeHours(business.officials);
