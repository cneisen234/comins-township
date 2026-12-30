import type { Paper } from "@/lib/papers";

/** Where the public notices come in. cominstwp.com, home page, 2026-12-30. */
export const noticesNow = async (): Promise<Paper[]> => [
  { title: "Zoning ordinance", about: "Final draft, revised November 3, 2026", file: "Comins Township Zoning Ordinance - FINAL DRAFT revised 11-3-26.pdf" },
  { title: "Zoning questions and answers", about: "From the public hearing on October 22, 2026", file: "Zoning 10.22.26 Public Hearing Q&A.pdf" },
  { title: "Township master plan", about: "Draft for public review, 2026 to 2031", file: "Master_Plan.pdf" },
  { title: "Oscoda County joint recreation plan", about: "Updated October 4, 2026", file: "Oscoda County Joint Rec - 10.4.26 Update.pdf" },
];
