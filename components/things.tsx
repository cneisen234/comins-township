import { SmallTitle } from "./title";

/** A line each: its name, and what there is to say about it. */
export const Things = ({ things }: { things: { title: string; about?: string }[] }) => (
  <ul className="rows">
    {things.map((t) => (
      <li key={t.title} className="py-4">
        <SmallTitle>{t.title}</SmallTitle>
        {t.about && <p>{t.about}</p>}
      </li>
    ))}
  </ul>
);
