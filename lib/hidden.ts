/**
 * Pages the client does not want on this site for now, kept rather than deleted. They still answer at
 * their own address, but nothing links to them and search engines are told to leave them out.
 * To bring one back, take its path out of data/hidden-pages.json.
 */
import HIDDEN from "@/data/hidden-pages.json";

export const isHidden = (href: string) => HIDDEN.includes(href.split(/[?#]/)[0]);

/** A menu or list without the entries that lead to a hidden page. */
export const shown = <T extends { href: string }>(links: readonly T[]) => links.filter((l) => !isHidden(l.href));

/** Spread into a page's metadata. */
export const robotsFor = (path: string) => (isHidden(path) ? { robots: { index: false, follow: true } } : {});
