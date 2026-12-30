import type { Fee } from "@/lib/fee";

/** What most people apply for. The steps to apply name its price. */
export const ROUTINE_PERMIT: Fee = { what: "Routine zoning permit", cents: 3000 };

/** cominstwp.com, 2020 Fee Rate Sheet and policy 102, revised January 28, 2020. */
export const zoningFeesNow = async (): Promise<Fee[]> => [
  ROUTINE_PERMIT,
  { what: "Sign permit", cents: 2500 },
  { what: "Property split", cents: 3000 },
  { what: "Property line adjustment", cents: 1000 },
  { what: "Permit to tear down a building", cents: 0 },
  { what: "Special use permit", cents: 40000 },
  { what: "Variance", cents: 35000 },
  { what: "Zoning change", cents: 35000 },
  { what: "Zoning Board of Appeals hearing", cents: 35000 },
];

/** cominstwp.com, policy 116A, in effect since May 27, 2026, as are the burials. */
export const graveFeesNow = async (): Promise<Fee[]> => [
  { what: "Township resident or taxpayer", cents: 5000 },
  { what: "County resident", cents: 40000 },
  { what: "Out of county", cents: 120000 },
];

export const burialFeesNow = async (): Promise<Fee[]> => [
  { what: "Full grave, April through November", cents: 55000 },
  { what: "Full grave, December through March", cents: 80000 },
  { what: "Baby grave", cents: 20000 },
  { what: "Cremains", cents: 15000 },
];

/** The fire department filling a pool, a pond or a small ice rink, without the driver's pay. cominstwp.com, policy 103. */
export const TRUCKLOAD: Fee = { what: "A truckload of water", cents: 10000 };
