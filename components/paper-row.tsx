import { paperLink, type Paper } from "@/lib/papers";
import { Anchor } from "./button";
import { SmallTitle } from "./title";

/** A document to open, in a list with `rows`. */
export function PaperRow({ title, about, file }: Paper) {
  return (
    <li className="break-inside-avoid py-4">
      <SmallTitle>
        <Anchor href={paperLink(file)} className="link-strong">
          {title} (PDF)
        </Anchor>
      </SmallTitle>
      {about && <p className="text-soft">{about}</p>}
    </li>
  );
}

export const Papers = ({ papers }: { papers: Paper[] }) => (
  <ul className="rows">
    {papers.map((p) => (
      <PaperRow key={p.file} {...p} />
    ))}
  </ul>
);
