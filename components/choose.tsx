"use client";

import { useId } from "react";

type Choosing = { label: string; choices: string[]; chosen: string; onChoose: (choice: string) => void };

/** One of many, to change what a list shows. */
export function Dropdown({ label, choices, chosen, onChoose }: Choosing) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <span data-dropdown>
        <select id={id} value={chosen} onChange={(e) => onChoose(e.target.value)}>
          {choices.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </span>
    </div>
  );
}

/** One of a few, side by side. On a phone, a dropdown. */
export function Tabs(choosing: Choosing) {
  const { label, choices, chosen, onChoose } = choosing;
  return (
    <>
      <div className="links:hidden">
        <Dropdown {...choosing} />
      </div>
      <div role="group" aria-label={label} className="hidden flex-wrap gap-2 links:flex">
        {choices.map((c) => (
          <button key={c} type="button" className="tab" aria-pressed={c === chosen} onClick={() => onChoose(c)}>
            {c}
          </button>
        ))}
      </div>
    </>
  );
}
