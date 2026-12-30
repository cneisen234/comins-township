import { SmallTitle } from "./title";

/** What it is on the left, and what goes with it on the right, a line each. `strong`: the right side is what people look for. */
export function Pairs({ title, pairs, strong }: { title: string; pairs: [left: string, right: string][]; strong?: boolean }) {
  return (
    <div>
      <SmallTitle>{title}</SmallTitle>
      <dl className="rows">
        {pairs.map(([left, right]) => (
          <div key={left} className="flex justify-between gap-6 py-2.5">
            <dt>{left}</dt>
            <dd className={strong ? "shrink-0 font-bold" : "shrink-0 text-soft"}>{right}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
