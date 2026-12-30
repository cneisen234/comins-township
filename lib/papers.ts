/** A document of theirs. `file` is where it is on their own site, where all of them still are. */
export type Paper = { title: string; about?: string; file: string };

/** The minutes of one day, as "2026-01-31". */
export type Minutes = { day: string; about?: string; file: string };

export const paperLink = (file: string) => encodeURI(`https://cominstwp.com/${file}`);
