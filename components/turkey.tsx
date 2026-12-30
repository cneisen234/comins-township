import { BILL, BODY, OUTLINE, WATTLE } from "./turkey-paths";

/** The turkey of their logo, in the measures of its own picture. */
export function Turkey() {
  return (
    <>
      <path d={BODY} fill="var(--beak)" stroke="var(--beak)" strokeWidth="7" />
      <path d={BILL} fill="var(--beak)" stroke="var(--beak)" strokeWidth="7" />
      <path d={WATTLE} fill="var(--rose)" stroke="var(--rose)" strokeWidth="7" />
      <path d={OUTLINE} fill="var(--maroon)" fillRule="evenodd" />
    </>
  );
}
