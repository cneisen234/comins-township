"use client";

import { useId, type ReactNode } from "react";
import { Button } from "./button";
import { useDialog } from "./use-dialog";

export function Window({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const dialog = useDialog(open, onClose);
  const heading = useId();
  return (
    <dialog {...dialog} data-window aria-labelledby={heading} aria-modal="true">
      {open && (
        <div>
          <h2 id={heading}>{title}</h2>
          {children}
          <Button onClick={onClose}>Close</Button>
        </div>
      )}
    </dialog>
  );
}
