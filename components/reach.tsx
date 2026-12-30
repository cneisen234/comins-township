import { business } from "@/lib/comins-township";
import { CALL, OFFICE, WRITE, addressLines, directionsTo } from "@/lib/links";
import { Anchor } from "./button";

/** Where they are and how to reach them. */
export function Reach() {
  return (
    <address>
      <p>
        <Anchor href={directionsTo(OFFICE)}>{addressLines(OFFICE).join(", ")}</Anchor>
      </p>
      <p>
        <Anchor href={CALL}>{business.phone}</Anchor>
      </p>
      <p>
        <Anchor href={WRITE}>{business.email}</Anchor>
      </p>
    </address>
  );
}
