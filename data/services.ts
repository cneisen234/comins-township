import { business } from "@/lib/comins-township";
import { price } from "@/lib/format";
import { hoursInWords } from "@/lib/officials";
import { RENTERS } from "@/lib/rental";

export type Service = {
  title: string;
  /** For Home, which only shows the ones that have it. */
  about?: string;
  href: string;
};

const treasurerHours = business.officials.filter((o) => o.title === "Treasurer").flatMap((o) => hoursInWords(o.hours));

/** What people come to the township for, the most common first. cominstwp.com, 2026-12-30. */
export const servicesNow = async (): Promise<Service[]> => [
  { title: "Property taxes", about: `Pay online, or see the treasurer: ${treasurerHours.join("; ")}.`, href: "/services#taxes" },
  { title: "Zoning permits", about: "Applications, setbacks and fees.", href: "/services#zoning" },
  { title: "Hall rental", about: `Seats ${business.hall.seats}. ${price(RENTERS.resident.cents)} for residents, ${price(RENTERS.outsider.cents)} for non-residents.`, href: "/hall-and-park" },
  { title: "Meeting minutes", about: "Township Board and Planning Commission.", href: "/meetings#minutes" },
  { title: "Elections", about: "Registration and election notices.", href: "/services#elections" },
  { title: "Cemetery", about: `${business.cemetery.name} prices, rules and plot plan.`, href: "/services#cemetery" },
  { title: "Property records", href: "/services#records" },
  { title: "Fire department", href: "/services#fire" },
  { title: "FOIA requests", href: "/services#foia" },
];
