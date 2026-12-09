/**
 * Shared helpers for the on-demand Open Graph card route
 * (`src/pages/og/[slug].png.ts`).
 *
 * The card URL carries only an encoded page path. The route never trusts a
 * caller-supplied title: it resolves the slug back to a prerendered page and
 * reads that page's own `og:title`. Path segments are joined with `__`
 * because segments themselves contain hyphens, so `-` can't be reversed.
 */

export const OG_HOME_SLUG = "home";
const SEGMENT_SEPARATOR = "__";

/** Page pathname → OG slug. `/case-studies/a/b/` → `case-studies__a__b`. */
export function ogSlugForPath(pathname: string): string {
  const trimmed = pathname.replace(/^\/+|\/+$/g, "");
  return trimmed ? trimmed.split("/").join(SEGMENT_SEPARATOR) : OG_HOME_SLUG;
}

/** Site-relative card URL for a page pathname. */
export function ogImagePath(pathname: string): string {
  return `/og/${ogSlugForPath(pathname)}.png`;
}

/** OG slug → page pathname, or null if the slug isn't a well-formed slug. */
export function pathForOgSlug(slug: string): string | null {
  if (slug.length > 200 || !/^[a-z0-9_-]+$/.test(slug)) return null;
  if (slug === OG_HOME_SLUG) return "/";
  const segments = slug.split(SEGMENT_SEPARATOR);
  if (segments.some((s) => s === "" || s.startsWith("_") || s.endsWith("_"))) {
    return null;
  }
  return `/${segments.join("/")}/`;
}
