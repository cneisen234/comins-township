import type { ReactNode } from "react";
import { Anchor } from "./button";
import { StandingTurkey } from "./fan";
import { PageTitle } from "./title";

/** The top of every page but Home: its title, what stands under it, and the turkey the line goes on from. */
export function PageTop({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="bg-tan">
      <div className="wrap grid grid-cols-[1fr_auto] items-end gap-x-4 sm:grid-rows-[1fr_auto]">
        <div className="max-sm:col-span-2 pt-10 lg:pt-16">
          <PageTitle>{title}</PageTitle>
        </div>
        {children}
        <div className="w-24 sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:w-56 lg:w-84">
          <StandingTurkey />
        </div>
      </div>
    </section>
  );
}

/** For under the title, side by side: a name, a link when it has somewhere to go, and what there is to say about it. */
export function TopList({ items }: { items: { href?: string; name: string; about: string }[] }) {
  return (
    <dl className="mb-10 grid gap-x-14 gap-y-5 lg:mb-14 lg:flex">
      {items.map(({ href, name, about }) => (
        <div key={name} className="max-w-80">
          <dt className="name">
            {href ? (
              <Anchor href={href} className="link-strong">
                {name}
              </Anchor>
            ) : (
              name
            )}
          </dt>
          <dd>{about}</dd>
        </div>
      ))}
    </dl>
  );
}
