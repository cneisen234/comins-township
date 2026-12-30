import { business } from "@/lib/comins-township";

export type Member = { name: string; role: string };

/** The officials, and the trustees. cominstwp.com, boardmembers.html, 2026-12-30, spelled as they are there. */
export const boardNow = async (): Promise<Member[]> => [
  ...business.officials.map((o) => ({ name: o.name, role: o.title })),
  { name: "Blake Synder", role: "Trustee" },
  { name: "John Kuziel II", role: "Trustee" },
];

/** cominstwp.com, pcmembers.html, 2026-12-30. */
export const planningNow = async (): Promise<Member[]> => [
  { name: "Kyle Yoder", role: "Chair" },
  { name: "Michelle Knepp", role: "Co-Chair" },
  { name: "John McConnell", role: "Secretary" },
  { name: "Jerry Kunnath", role: "Member" },
  { name: "John Kuziel II", role: "Member" },
];

/** cominstwp.com, fire.html, 2026-12-30. */
export const fireNow = async (): Promise<{ chief: Member; others: Member[] }> => ({
  chief: { name: "Rodd Layman", role: "Fire Chief" },
  others: [
    { name: "Kent Kauffman", role: "Assistant Chief" },
    { name: "Edward Troyer", role: "Captain" },
  ],
});
