"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** What just happened, or why there's nothing here. `arrives`: it replaced what someone was using, so they're taken to it. */
export function Message({ title, children, arrives, isPage }: { title: string; children?: ReactNode; arrives?: boolean; isPage?: boolean }) {
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!arrives || !heading.current) return;
    heading.current.focus({ preventScroll: true });
    // With what stands around it, when it has something.
    (heading.current.closest("[data-arrival]") ?? heading.current).scrollIntoView({ block: "start" });
  }, [arrives]);

  const Heading = isPage ? "h1" : "h2";
  return (
    <div className="grid justify-items-start gap-5">
      <Heading ref={heading} tabIndex={-1}>
        {title}
      </Heading>
      {children}
    </div>
  );
}
