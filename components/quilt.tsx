import Link from "next/link";
import type { Service } from "@/data/services";
import { TrackPatch } from "./turkey-tracks";

/** Six across, some patches are a service (S) and the others Turkey Tracks (T). On smaller screens only as many as make whole rows. */
const PATTERN = "TSTSTSSTSTSTTSTSTS";
const PLACES = [...PATTERN].filter((patch) => patch === "S").length;
const ON_EVERY_SCREEN = 0;
const FROM_TABLETS = [3, 8];

const shownOn = (track: number) => (track === ON_EVERY_SCREEN ? undefined : FROM_TABLETS.includes(track) ? "max-sm:hidden" : "max-lg:hidden");

/** Their services as a quilt: each plain patch leads to one. The pattern is made for nine: more go on after it. */
export function Quilt({ services }: { services: Service[] }) {
  const patches = PATTERN + "S".repeat(Math.max(0, services.length - PLACES));
  let track = 0;
  let service = 0;
  return (
    <ul className="quilt">
      {[...patches].map((patch, i) => {
        if (patch === "T") {
          const which = track++;
          return (
            <li key={i} className={shownOn(which)} aria-hidden="true">
              <TrackPatch dark={which % 2 === 0} />
            </li>
          );
        }
        const s = services[service++];
        return (
          s && (
            <li key={s.href}>
              <Link href={s.href}>{s.title}</Link>
            </li>
          )
        );
      })}
    </ul>
  );
}
