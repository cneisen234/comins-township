import type { ReactNode } from "react";

// The space under a title is set here, and never on a page. A list under a small title gets its own in globals.css.

/** The page's own title, once a page. */
export const PageTitle = ({ children }: { children: ReactNode }) => <h1 className="mb-6">{children}</h1>;

/** A part of the page. */
export const Title = ({ children }: { children: ReactNode }) => <h2 className="mb-6">{children}</h2>;

/** Inside a part of the page. */
export const SmallTitle = ({ children }: { children: ReactNode }) => <h3>{children}</h3>;
