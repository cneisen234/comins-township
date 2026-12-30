import { hoursNow } from "@/data/hours";
import { business } from "@/lib/comins-township";
import { thisYear } from "@/lib/dates";
import type { Column } from "@/lib/pages";
import { ROBOT_KEY } from "@/lib/robot-check";
import { Anchor } from "./button";
import { FeatherEdge } from "./feather-edge";
import { Hours } from "./hours";
import { Reach } from "./reach";
import { TurkeyTracks } from "./turkey-tracks";

export async function Footer({ columns }: { columns: Column[] }) {
  const hours = await hoursNow();
  return (
    <footer data-footer>
      <FeatherEdge />
      <div className="wrap pt-14 pb-10">
        <div data-columns>
          <div>
            <h2>{business.name}</h2>
            <Reach />
          </div>
          {hours && <Hours hours={hours} />}
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2>{column.title}</h2>
              <ul>
                {column.links.map((l) => (
                  <li key={l.href}>
                    <Anchor href={l.href}>{l.label}</Anchor>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div data-small-print>
          <p>
            © {thisYear()} {business.name}
          </p>
          {ROBOT_KEY && (
            <p>
              Protected by reCAPTCHA. The Google <Anchor href="https://policies.google.com/privacy">Privacy Policy</Anchor> and{" "}
              <Anchor href="https://policies.google.com/terms">Terms of Service</Anchor> apply.
            </p>
          )}
          <p>
            <Anchor href="https://www.kindlingdigital.org/" className="link-alone">
              Website by Kindling Digital
            </Anchor>
          </p>
        </div>
      </div>
      <TurkeyTracks />
    </footer>
  );
}
