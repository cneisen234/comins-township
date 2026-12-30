import { Turkey } from "./turkey";

/** Their turkey in its ring, small, beside the chosen name in the gallery. */
export function Mark() {
  return (
    <svg viewBox="0 0 960 960" className="size-7 shrink-0 rounded-full" aria-hidden="true">
      <rect width="960" height="960" fill="var(--tan)" />
      <Turkey />
    </svg>
  );
}
