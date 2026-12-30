"use client";

/** On or off, named in words, and its state in words too. */
export function Switch({ id, label, on, onChange }: { id?: string; label: string; on: boolean; onChange: (on: boolean) => void }) {
  return (
    <button type="button" role="switch" id={id} aria-checked={on} aria-label={label} onClick={() => onChange(!on)}>
      <span>{label}</span> <span>{on ? "On" : "Off"}</span>
    </button>
  );
}
