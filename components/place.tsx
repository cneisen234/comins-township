import { addressLines, directionsTo, type Place } from "@/lib/links";
import { ButtonLink } from "./button";
import { SmallTitle } from "./title";

export const DirectionsButton = ({ to }: { to: Place }) => (
  <ButtonLink line href={directionsTo(to)}>
    Get directions<span className="sr-only"> to {to.name}</span>
  </ButtonLink>
);

/** Where it is, and the way there. `named`: with its name, where no title says it. */
export const PlaceToGo = ({ place, named }: { place: Place; named?: boolean }) => (
  <div className="grid justify-items-start gap-5">
    <div>
      {named && <SmallTitle>{place.name}</SmallTitle>}
      <p>{addressLines(place).join(", ")}</p>
    </div>
    <DirectionsButton to={place} />
  </div>
);
