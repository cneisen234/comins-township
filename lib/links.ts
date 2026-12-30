import { business } from "@/lib/comins-township";

export type Place = Pick<typeof business, "name" | "address">;

/** The office, as Google Maps knows it. */
export const OFFICE: Place = { name: business.onGoogle, address: business.address };

export const addressLines = ({ address: { street, town, state, zip } }: Place) => [street, `${town}, ${state} ${zip}`];
export const CALL = `tel:+1${business.phone.replace(/\D/g, "")}`;
export const callExtension = (extension: number) => `${CALL},${extension}`;
export const WRITE = `mailto:${business.email}`;

/** Its name comes first, so the pin on the map shows it and not only a street number. */
const onTheMap = (place: Place) => [place.name, ...addressLines(place)].join(", ");

export const directionsTo = (place: Place) => `https://www.google.com/maps/dir/?${new URLSearchParams({ api: "1", destination: onTheMap(place) })}`;
export const mapOf = (place: Place) => `https://www.google.com/maps?${new URLSearchParams({ q: onTheMap(place), output: "embed" })}`;
