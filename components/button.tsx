import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";

/** A link to a page of this site, a phone call, an email or another site. */
export function Anchor({ href, ...rest }: ComponentProps<"a"> & { href: string }) {
  return href.startsWith("/") ? <Link href={href} {...rest} /> : <a href={href} {...rest} />;
}

type Pressed = Omit<ComponentProps<"button">, "aria-label" | "aria-disabled" | "disabled"> & {
  /** What a screen reader calls it, when its own words aren't enough. It holds those words too. */
  name?: string;
  /** Pressing it does nothing. The page says why beside it. */
  off?: boolean;
};

/** Filled for the one main thing, only outlined, or with no look of its own. */
type Look = { line?: boolean; bare?: boolean };

const lookOf = ({ line, bare }: Look) => (bare ? undefined : line ? "btn-line" : "btn");

/** Still reachable by keyboard when it's off, so whoever can't see that hears it. */
export function Button({ name, off, line, bare, onClick, type = "button", ...rest }: Pressed & Look) {
  return <button type={type} className={lookOf({ line, bare })} aria-label={name} aria-disabled={off} onClick={off ? (e) => e.preventDefault() : onClick} {...rest} />;
}

/** A page people go to by pressing a button, not by reading a link. */
export function ButtonLink({ href, onClick, line, children }: { href: string; onClick?: () => void; children: ReactNode } & Pick<Look, "line">) {
  return (
    <Anchor href={href} className={lookOf({ line })} onClick={onClick}>
      {children}
    </Anchor>
  );
}
