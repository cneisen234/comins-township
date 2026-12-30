import type { ReactNode } from "react";
import { business } from "@/lib/comins-township";
import { callExtension } from "@/lib/links";
import { hoursInWords, type Official } from "@/lib/officials";
import { Anchor } from "./button";
import { SmallTitle } from "./title";

/** Who to see about something. */
export function PersonCard({ name, title, children }: { name: string; title: string; children: ReactNode }) {
  return (
    <div className="card px-6 py-5">
      <SmallTitle>{name}</SmallTitle>
      <p>{title}</p>
      <div className="mt-3">{children}</div>
    </div>
  );
}

const officialOf = (title: Official["title"]) => business.officials.find((o) => o.title === title);

/** When someone is in the office, and their number. */
export function OfficialTimes({ title }: { title: Official["title"] }) {
  const official = officialOf(title);
  if (!official) return null;
  return (
    <div>
      {hoursInWords(official.hours).map((line) => (
        <p key={line}>{line}</p>
      ))}
      {official.otherwise && <p>{official.otherwise}</p>}
      <p className="mt-1.5">
        <Anchor href={callExtension(official.extension)} className="link-alone">
          {business.phone}, ext. {official.extension}
        </Anchor>
      </p>
    </div>
  );
}

/** Someone who keeps office hours. `as`: what they are here, when that's not their title. `withAll`: everything they handle, too. */
export function OfficialCard({ title, as, withAll }: { title: Official["title"]; as?: string; withAll?: boolean }) {
  const official = officialOf(title);
  return (
    official && (
      <PersonCard name={official.name} title={as ?? title}>
        <OfficialTimes title={title} />
        {withAll && (
          <ul className="mt-3">
            {official.handles.map((h) => (
              <li key={h.href}>
                <Anchor href={h.href} className="link inline-flex min-h-9 items-center">
                  {h.label}
                </Anchor>
              </li>
            ))}
          </ul>
        )}
      </PersonCard>
    )
  );
}
