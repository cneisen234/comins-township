"use client";

import { useState } from "react";
import { count } from "@/lib/format";
import type { Paper } from "@/lib/papers";
import { Dropdown, Tabs } from "./choose";
import { PaperRow } from "./paper-row";

/** `years`: the documents by year, the newest first. The ones that aren't from any year are all under "". */
export type PaperKind = { name: string; years: [year: string, papers: Paper[]][] };

/** All their documents, one kind and one year at a time. */
export function PaperList({ kinds }: { kinds: PaperKind[] }) {
  const [name, setName] = useState(kinds[0].name);
  const [year, setYear] = useState("");
  const { years } = kinds.find((k) => k.name === name) ?? kinds[0];
  // The same year stays chosen from one kind to the next, when that has it too.
  const [chosen, papers] = years.find(([y]) => y === year) ?? years[0];
  return (
    <>
      {/* As tall without a year, so nothing moves under the pointer. */}
      <div className="grid gap-4 sm:min-h-21 sm:grid-cols-[1fr_--spacing(36)] sm:items-end">
        <Tabs label="Kind of document" choices={kinds.map((k) => k.name)} chosen={name} onChoose={setName} />
        {chosen && <Dropdown label="Year" choices={years.map(([y]) => y)} chosen={chosen} onChoose={setYear} />}
      </div>
      <p className="mt-6 text-soft" aria-live="polite">
        {count(papers.length, "document")}
      </p>
      <ul className="rows mt-3 gap-20 lg:columns-2">
        {papers.map((p) => (
          <PaperRow key={p.file} {...p} />
        ))}
      </ul>
    </>
  );
}
