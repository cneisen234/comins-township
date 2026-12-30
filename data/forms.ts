import type { Paper } from "@/lib/papers";
import { POLICY_FILES } from "./papers";

/** What each service has to download. cominstwp.com, 2026-12-30, on the page of each. */
export const formsNow = async (): Promise<Record<"hall" | "records" | "zoning" | "cemetery" | "elections" | "fire" | "foia", Paper[]>> => ({
  hall: [
    { title: "Rental agreement", file: POLICY_FILES.hallForm },
    { title: "Clean-up checklist", file: POLICY_FILES.hallChecklist },
  ],
  records: [{ title: "Board of Review dates", about: "2026", file: "BOR 2026 Meeting Dates.pdf" }],
  zoning: [
    { title: "Zoning permit application", file: "applications/Copy of Zoning Permit Application 2020.pdf" },
    { title: "Application instructions", file: "applications/2020 Zoning Permit application instructions.pdf" },
    { title: "Setbacks", file: "applications/Setbacks for Comins Twp.pdf" },
    { title: "Sign permit application", file: "applications/Sign Permit appl. 2020.pdf" },
    { title: "Special use and variance hearing application", file: "applications/2020 Zoning Special Use and Variance Hearing Application.pdf" },
  ],
  cemetery: [
    { title: "Prices, with foundations by stone size", file: POLICY_FILES.cemeteryPrices },
    { title: "Rules and regulations", file: "Cemetery-Rules-Regulations.pdf" },
    { title: "Plot plan", file: "FAIRVIEW CEMETARY 12-14-24-C1-1.pdf" },
  ],
  elections: [
    { title: "Registration notice", about: "November 3, 2026 election", file: "elections/Registration Notice November 3 2026.pdf" },
    { title: "Notice of election", about: "November 3, 2026 election", file: "elections/Notice of November 3 2026 Election & Accuracy Testing.pdf" },
  ],
  fire: [
    { title: "Filling pools, ponds and small ice rinks", file: POLICY_FILES.pools },
    { title: "Application to burn a structure", file: POLICY_FILES.burning },
  ],
  foia: [
    { title: "FOIA request forms", file: "foia/FOIA Forms 5-27-2025.pdf" },
    { title: "Summary of procedures and guidelines", file: "foia/Public Summary FOIA.pdf" },
  ],
});
