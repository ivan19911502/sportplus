import { getNews, getTeams } from "./data";

const KNOWN_SLUGS: Record<string, ReadonlySet<string>> = {
  teams: new Set(getTeams().map((t) => t.slug)),
  news: new Set(getNews().map((n) => n.slug)),
};

function decode(segment: string): string | null {
  try {
    return decodeURIComponent(segment);
  } catch {
    return null;
  }
}

/**
 * True for `/teams/<slug>` and `/news/<slug>` whose slug does not exist.
 * Other paths (including deeper ones) are left to the router.
 */
export function isUnknownDetailPath(pathname: string): boolean {
  const match = /^\/(teams|news)\/([^/]+)\/?$/.exec(pathname);
  if (!match) return false;
  const slug = decode(match[2]);
  return slug === null || !KNOWN_SLUGS[match[1]].has(slug);
}
