/** A dollar, in cents. */
const DOLLAR = 100;

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

const money = (cents: number) => dollars.format(cents / DOLLAR);

/** "$30", "$7.50", or "Free". */
export const price = (cents: number) => (cents ? money(cents).replace(/\.00$/, "") : "Free");

const lists = new Intl.ListFormat("en-US");

/** "one, two, and three". */
export const listed = (all: string[]) => lists.format(all);

/** "1 item", "2 items". */
export const count = (n: number, one: string) => `${n.toLocaleString("en-US")} ${n === 1 ? one : `${one}s`}`;
