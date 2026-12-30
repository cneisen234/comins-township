"use client";

import { useSyncExternalStore, type ComponentProps, type ReactNode } from "react";
import { YES, type Check, type Choice, type When, type Words, type YesNo } from "@/lib/checks";
import type { BoxOf } from "./form";
import { Switch } from "./switch";

type Any = BoxOf<Check>;

const problemId = (box: Any) => `${box.id}-problem`;

/** What screen readers need to know about a box. */
const said = (box: Any) => ({
  "aria-required": box.check.required || undefined,
  "aria-invalid": box.problem ? true : undefined,
  "aria-describedby": box.problem ? problemId(box) : undefined,
});

const labelText = (box: Any, label: string) => (box.check.required || box.check.kind === "yes" ? label : `${label} (optional)`);

const Problem = ({ box }: { box: Any }) => (
  <p id={problemId(box)} data-problem>
    {box.problem}
  </p>
);

function Field({ box, label, children }: { box: Any; label: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={box.id}>{labelText(box, label)}</label>
      {children}
      <Problem box={box} />
    </div>
  );
}

/** What a phone's keyboard and the browser's own filling-in need, by what the box holds. */
const TYPES: Record<Words["kind"], Pick<ComponentProps<"input">, "type" | "inputMode" | "autoComplete" | "spellCheck" | "autoCapitalize">> = {
  text: { type: "text" },
  long: {},
  email: { type: "email", autoComplete: "email", spellCheck: false, autoCapitalize: "none" },
  phone: { type: "tel", autoComplete: "tel" },
};

/** Words of any kind: the check decides which. `fills`: what the browser may fill in, like "name". */
export function TextBox({ box, label, fills }: { box: BoxOf<Check<unknown, Words>>; label: string; fills?: string }) {
  const shared = { id: box.id, name: box.name, value: box.typed, ...said(box) };
  return (
    <Field box={box} label={label}>
      {box.check.kind === "long" ? (
        <textarea {...shared} onChange={(e) => box.onType(e.target.value)} />
      ) : (
        <input {...TYPES[box.check.kind]} {...(fills && { autoComplete: fills })} {...shared} onChange={(e) => box.onType(e.target.value)} />
      )}
    </Field>
  );
}

const neverChanges = () => () => {};

/** Only the browser knows what day it is now: the page may have been made yesterday. */
const useLimit = (limit: () => string | undefined) => useSyncExternalStore(neverChanges, limit, () => undefined);

/** A day or a time. */
export function WhenBox({ box, label }: { box: BoxOf<Check<unknown, When>>; label: string }) {
  const { kind, between } = box.check;
  const least = useLimit(() => between().least);
  const most = useLimit(() => between().most);
  return (
    <Field box={box} label={label}>
      <input type={kind === "day" ? "date" : "time"} id={box.id} name={box.name} value={box.typed} min={least} max={most} {...said(box)} onChange={(e) => box.onType(e.target.value)} />
    </Field>
  );
}

/** One of many. */
export function ChoiceBox({ box, label }: { box: BoxOf<Check<unknown, Choice>>; label: string }) {
  return (
    <Field box={box} label={label}>
      <span data-dropdown>
        <select id={box.id} name={box.name} value={box.typed} {...said(box)} onChange={(e) => box.onType(e.target.value)}>
          <option value="">Choose one</option>
          {Object.entries(box.check.choices).map(([value, words]) => (
            <option key={value} value={value}>
              {words}
            </option>
          ))}
        </select>
      </span>
    </Field>
  );
}

export function SwitchBox({ box, label }: { box: BoxOf<Check<unknown, YesNo>>; label: string }) {
  return <Switch id={box.id} label={label} on={box.typed === YES} onChange={(on) => box.onType(on ? YES : "")} />;
}
