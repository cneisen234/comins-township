import type { ReactNode } from "react";
import { Fan } from "./fan";
import { Page } from "./page";

/** A page with nothing on it but what went wrong, beside the turkey with its tail folded. */
export function Folded({ children }: { children: ReactNode }) {
  return (
    <Page>
      <section className="bg-tan">
        <div className="wrap grid items-end lg:grid-cols-[4fr_5fr]">
          <div className="relative z-2 pt-14 pb-6 lg:pt-24 lg:pb-28">{children}</div>
          <Fan alone hours={{}} />
        </div>
      </section>
      <div className="h-56 bg-beak" />
    </Page>
  );
}
