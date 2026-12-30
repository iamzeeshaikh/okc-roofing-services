#!/usr/bin/env node
/**
 * Records the last commit date of each file that produces a page, into
 * src/data/lastmod.json, for src/pages/sitemap.xml.ts to read.
 *
 * Why not read the dates at build time? Vercel builds from a tarball with no
 * .git directory, and a fresh checkout stamps every file's mtime with the
 * checkout time — so both git and mtime would tell Google that all 52 URLs
 * changed on every deploy, which is the same lie as the frozen constant this
 * replaces, just in the other direction. Generating the dates here and
 * committing them means the sitemap ships the truth: a page's lastmod moves
 * when, and only when, somebody commits a change to what it renders.
 *
 * Run it before committing content changes:  npm run lastmod
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "src/data/lastmod.json");

/**
 * Every tracked path whose content ends up in a page, grouped by what it feeds.
 * Global chrome (BaseLayout, Header, Footer, SEO) is deliberately left out — a
 * footer tweak is not a change to what any given page is about, and letting it
 * bump all 52 URLs at once is exactly the noise Google learns to ignore.
 */
const SOURCES = {
  home: ["src/pages/index.astro", "src/data/site.ts"],
  about: ["src/pages/about/index.astro"],
  contact: ["src/pages/contact/index.astro", "src/components/QuoteForm.astro"],
  quote: ["src/pages/get-a-quote/index.astro", "src/components/QuoteForm.astro"],
  reviews: ["src/pages/reviews/index.astro"],
  privacy: ["src/pages/privacy/index.astro"],
  blogIndex: ["src/pages/blog/index.astro"],
  servicesIndex: ["src/pages/services/index.astro", "src/components/ServiceCard.astro"],
  service: ["src/pages/services/[slug].astro", "src/data/services.ts"],
  locationsIndex: ["src/pages/locations/index.astro", "src/components/LocationCard.astro"],
  location: ["src/pages/locations/[slug].astro", "src/data/locations.ts"],
  roofingTypesIndex: [
    "src/pages/roofing-types/index.astro",
    "src/components/RoofingTypeCard.astro",
  ],
  roofingType: ["src/pages/roofing-types/[slug].astro", "src/data/roofing-types.ts"],
};

/** Blog posts carry their own date, so each one gets its own entry. */
const BLOG_DIR = "src/content/blog";
const BLOG_TEMPLATE = "src/pages/blog/[slug].astro";

function lastCommit(file) {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", file], {
      cwd: ROOT,
      encoding: "utf8",
    }).trim();
    return out || null;
  } catch {
    return null;
  }
}

/** Newest real commit date among the files, or today for work not committed yet. */
function newest(files) {
  const stamps = files.map(lastCommit).filter(Boolean).sort();
  return stamps.length ? stamps[stamps.length - 1] : new Date().toISOString();
}

const dates = {};
for (const [key, files] of Object.entries(SOURCES)) dates[key] = newest(files);

const posts = {};
for (const file of fs.readdirSync(path.join(ROOT, BLOG_DIR)).sort()) {
  if (!file.endsWith(".md")) continue;
  // The template renders the post too, so a template change is a real change
  // to the page — but the post's own file is what usually moves.
  posts[file.replace(/\.md$/, "")] = newest([`${BLOG_DIR}/${file}`, BLOG_TEMPLATE]);
}
dates.posts = posts;

// Per-page dates are written by hand when one entry in a shared data file changes; keep them.
const previous = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};
dates.pages = previous.pages ?? {};

fs.writeFileSync(OUT, `${JSON.stringify(dates, null, 2)}\n`);
console.log(`Wrote ${path.relative(ROOT, OUT)}`);
for (const [key, value] of Object.entries(dates)) {
  if (typeof value === "string") console.log(`  ${key}: ${value}`);
}
console.log(`  posts: ${Object.keys(posts).length} entries`);
