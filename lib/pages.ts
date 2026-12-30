// Every page of the site, once. The header, the footer and the sitemap all read this list.

export type Link = { href: string; label: string };

type SitePage = Link & {
  /** What it goes under once the menu has more than six links. */
  category?: string;
  /** In the sitemap, but not in the menus. */
  hidden?: boolean;
};

export const PAGES: SitePage[] = [
  { href: "/", label: "Home" },
  { href: "/meetings", label: "Meetings" },
  { href: "/services", label: "Services" },
  { href: "/hall-and-park", label: "Hall & Park" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
];

/** The one main button beside the menu. */
export const MAIN_BUTTON: Link | null = { href: "/services#taxes", label: "Pay taxes" };

export type MenuItem = { kind: "link"; link: Link } | { kind: "category"; label: string; links: Link[] };
export type Column = { title: string; links: Link[] };
