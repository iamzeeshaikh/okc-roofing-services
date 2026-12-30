import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

import { SITE } from "../data/site";
import { SERVICES } from "../data/services";
import { LOCATIONS } from "../data/locations";
import { ROOFING_TYPES } from "../data/roofing-types";
import lastmod from "../data/lastmod.json";

/**
 * One flat `urlset` at /sitemap.xml listing every indexable page — no sitemap
 * index, no child sitemaps. Replaces @astrojs/sitemap, which always emits
 * `sitemap-index.xml` + `sitemap-0.xml`; a crawler reading the index came away
 * with one URL instead of the real page list.
 *
 * `lastmod` comes from src/data/lastmod.json, which `npm run lastmod` fills
 * with the real git commit date of each page's source files. The previous
 * frozen constant (2026-07-10) survived several content rewrites and told
 * Google nothing had changed when plenty had; `new Date()` would claim
 * everything changed on every deploy, which Google learns to ignore just as
 * fast. Committed commit dates stay true on Vercel, where the build has no
 * .git directory and every file's mtime is the checkout time.
 */

const BASE = SITE.url.replace(/\/$/, "");

/** The site is trailingSlash: "always" — every loc must match, or it redirects. */
const url = (path: string) => {
  const clean = `/${path.replace(/^\/|\/$/g, "")}/`.replace(/\/{2,}/g, "/");
  return `${BASE}${clean === "//" ? "/" : clean}`;
};

const xmlEscape = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

type Entry = { loc: string; lastmod: string };

/** Services and locations share one data file each, so a page edited on its own is dated here. */
const pageDate = (path: string, shared: string) =>
  (lastmod.pages as Record<string, string | undefined>)[path] ?? shared;

export const GET: APIRoute = async () => {
  const posts = await getCollection("blog");

  const entries: Entry[] = [
    { loc: url("/"), lastmod: lastmod.home },
    { loc: url("about"), lastmod: lastmod.about },
    { loc: url("services"), lastmod: lastmod.servicesIndex },
    ...SERVICES.map((service) => ({
      loc: url(`services/${service.slug}`),
      lastmod: pageDate(`services/${service.slug}`, lastmod.service),
    })),
    { loc: url("roofing-types"), lastmod: lastmod.roofingTypesIndex },
    ...ROOFING_TYPES.map((type) => ({
      loc: url(`roofing-types/${type.slug}`),
      lastmod: lastmod.roofingType,
    })),
    { loc: url("locations"), lastmod: lastmod.locationsIndex },
    ...LOCATIONS.map((location) => ({
      loc: url(`locations/${location.slug}`),
      lastmod: pageDate(`locations/${location.slug}`, lastmod.location),
    })),
    { loc: url("blog"), lastmod: lastmod.blogIndex },
    ...posts
      .slice()
      .sort((a, b) => a.slug.localeCompare(b.slug))
      .map((post) => ({
        loc: url(`blog/${post.slug}`),
        // Fall back to the post's own publish date if it has no commit yet.
        lastmod:
          (lastmod.posts as Record<string, string | undefined>)[post.slug] ??
          post.data.date.toISOString(),
      })),
    { loc: url("reviews"), lastmod: lastmod.reviews },
    { loc: url("contact"), lastmod: lastmod.contact },
    { loc: url("get-a-quote"), lastmod: lastmod.quote },
    { loc: url("privacy"), lastmod: lastmod.privacy },
  ];

  // A duplicate <loc> is a GSC warning; a missing one is a missing page.
  const seen = new Set<string>();
  for (const entry of entries) {
    if (seen.has(entry.loc)) throw new Error(`Duplicate sitemap loc: ${entry.loc}`);
    seen.add(entry.loc);
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (entry) =>
      `  <url>\n    <loc>${xmlEscape(entry.loc)}</loc>\n    <lastmod>${new Date(
        entry.lastmod,
      ).toISOString()}</lastmod>\n  </url>`,
  )
  .join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
