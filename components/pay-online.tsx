"use client";

import { useState, type ReactNode } from "react";
import { Button } from "./button";
import { Window } from "./window";

// DEMO: when the site goes live, this is a link to the township's payment page (paylocalgov.com, on their taxes.html).

/** `children`: how to pay until then. */
export function PayOnline({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Pay online</Button>
      <Window open={open} onClose={() => setOpen(false)} title="Online payment isn’t open yet">
        {children}
      </Window>
    </>
  );
}
