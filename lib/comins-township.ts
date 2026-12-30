// The facts about the township, each once, with where it came from.

import type { Official } from "@/lib/officials";

type Address = { street: string; town: string; state: string; zip: string };

type Business = {
  name: string;
  isDemo: boolean;
  /** One sentence, for Google and shared links. */
  description: string;
  /** Every time on the site is this clock's. */
  timeZone: string;
  /** Like (989) 555-0123. */
  phone: string;
  email: string;
  /** Where the site lives, with nothing after it. */
  url: string;
  /** Everyone who keeps office hours. Together they're when the office is open. */
  officials: Official[];
  address: Address;
  /** What Google Maps calls the office: by any other name the pin only shows the street number. */
  onGoogle: string;
  /** For letters. */
  mail: string;
  hall: { name: string; address: Address; seats: number };
  park: { name: string; address: Address };
  cemetery: { name: string; where: string };
  /** `records`: where anyone can look up a property. */
  assessor: { name: string; mail: string; records: string };
};

export const business: Business = {
  name: "Comins Township", // Google
  isDemo: true,
  description: "Comins Township is located in the near-northeast corner of Oscoda County, Michigan.", // cominstwp.com, home page
  timeZone: "America/Detroit",
  phone: "(989) 555-0123", // DEMO
  email: "hello@comins-township.example.com", // DEMO
  url: "https://comins-township.vercel.app", // DEMO
  // cominstwp.com, home page and contact.html, 2026-12-30
  officials: [
    {
      name: "Almanzo Kauffman",
      title: "Supervisor",
      hours: { 1: { open: 10, close: 14 }, 3: { open: 13, close: 17 } },
      extension: 1,
      handles: [{ href: "/services#zoning", label: "Zoning permits" }],
    },
    {
      name: "Amanda Barajas",
      title: "Clerk",
      hours: { 2: { open: 9.5, close: 14.5 } },
      extension: 3,
      handles: [
        { href: "/hall-and-park", label: "Hall and pavilion rentals" },
        { href: "/services#elections", label: "Elections" },
        { href: "/services#cemetery", label: "Cemetery" },
        { href: "/services#fire", label: "Fire department" },
        { href: "/services#foia", label: "FOIA requests" },
      ],
      otherwise: "Or by appointment",
    },
    {
      name: "Kevin Salsbury",
      title: "Treasurer",
      hours: { 2: { open: 9, close: 12 }, 4: { open: 9, close: 12 } },
      extension: 2,
      handles: [{ href: "/services#taxes", label: "Property taxes and tax records" }],
      otherwise: "After tax season, call for an appointment",
    },
  ],
  address: {
    street: "2090 E. Miller Rd.", // Google
    town: "Fairview", // Google
    state: "MI", // Google
    zip: "48621", // Google
  },
  onGoogle: "Comins Twp Office", // Google Maps, 2026-12-30
  mail: "P.O. Box 190, Fairview, MI 48621", // cominstwp.com, contact.html
  // cominstwp.com, hall.html, and the sign on the hall
  hall: { name: "Comins Township Hall", address: { street: "1651 N. Abbe Rd.", town: "Fairview", state: "MI", zip: "48621" }, seats: 200 },
  // cominstwp.com, boney.html
  park: { name: "Boney Park", address: { street: "1386-1398 Maple Dr.", town: "Fairview", state: "MI", zip: "48621" } },
  // cominstwp.com, cemetery.html
  cemetery: { name: "Fairview Cemetery", where: "1750 N. Abbe Rd., Fairview" },
  // cominstwp.com, assessor.html
  assessor: {
    name: "Toni Brusch",
    mail: "P.O. Box 882, Mio, MI 48647",
    records: "https://beacon.schneidercorp.com/Application.aspx?AppID=1122&LayerID=28279&PageTypeID=2&PageID=11632",
  },
};
