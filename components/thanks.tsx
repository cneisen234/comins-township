"use client";

import type { ReactNode } from "react";
import { Button } from "./button";
import { ThankfulFan } from "./fan";
import { Message } from "./message";

/** Where a form ends: the turkey fans its tail, over what happens next. `again`: the words on the button for another one. */
export function Thanks({ title, again, onAgain, children }: { title: string; again: string; onAgain: () => void; children: ReactNode }) {
  return (
    <div data-arrival className="card overflow-hidden">
      <div className="bg-tan px-10 pt-8">
        <ThankfulFan />
      </div>
      <div className="bg-beak px-6 pt-10 pb-8 sm:px-9">
        <Message arrives title={title}>
          {children}
          <Button line onClick={onAgain}>
            {again}
          </Button>
        </Message>
      </div>
    </div>
  );
}
