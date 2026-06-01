# OKC Roofing Services Website

A fast, SEO-optimized marketing website for a local Oklahoma City roofing contractor, built with **Astro 4 + TypeScript + Tailwind CSS**. Static output, sitemap, structured data (JSON-LD), and a full content set covering 12 services, 5 roofing materials, 16 service-area locations, and 10 blog posts.

---

## 1. Quick Start

```bash
# Install dependencies
npm install

# Start the dev server (http://localhost:4321)
npm run dev

# Build the production site to ./dist
npm run build

# Preview the production build locally
npm run preview
```

Requires Node 18+ (Node 20+ recommended).

---

## 2. Tech Stack

- **Astro 4** (static output, `trailingSlash: 'always'`)
- **TypeScript** (strict)
- **Tailwind CSS** via `@astrojs/tailwind`
- **@astrojs/sitemap** (auto-generates `sitemap-index.xml`)
- Content Collections for the blog (`src/content/blog/`)

### Project structure

```
src/
  components/    Reusable UI (Header, Footer, Hero, QuoteForm, FAQ, cards, etc.)
  content/blog/  10 Markdown blog posts (+ config.ts schema)
  data/          site.ts, services.ts, roofing-types.ts, locations.ts (all content)
  layouts/       BaseLayout.astro
  pages/         Routes (index, about, contact, get-a-quote, reviews,
                 services/[slug], roofing-types/[slug], locations/[slug],
                 blog/[slug], 404)
public/
  fonts/         (add woff2 files — see below)
  images/        (add hero-bg.jpg, og-default.jpg — see images/README.txt)
  styles/fonts.css, robots.txt, _headers, favicon.svg
```

Most page content lives in the `src/data/*.ts` files — edit those to change service/location/material copy site-wide.

---

## 3. Deployment to Netlify

This site is configured for Netlify out of the box.

1. Push the repo to GitHub/GitLab.
2. In Netlify: **Add new site → Import an existing project**.
3. Build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Deploy.

- `public/_headers` adds security headers and long-cache rules (Netlify reads this automatically).
- The contact/quote forms use **Netlify Forms** (`data-netlify="true"`). Netlify detects them on deploy. Configure form notifications in **Site settings → Forms**. To use a different handler (Formspree, serverless function, etc.), edit `src/components/QuoteForm.astro` — see the TODO at the top of that file.

Other static hosts (Vercel, Cloudflare Pages) also work; if you leave Netlify Forms you'll need an alternative form handler.

---

## 4. PRE-LAUNCH CHECKLIST

### CRITICAL — do not launch without these
- [ ] **Phone number** — `src/data/site.ts` (`phone`, `phoneHref`). Currently a placeholder `(405) 555-0199`.
- [ ] **Email** — `src/data/site.ts` (`email`).
- [ ] **Business address + ZIP** — `src/data/site.ts` (`address`).
- [ ] **Oklahoma contractor license number** — `src/data/site.ts` (`licenseNumber`).
- [ ] **Remove/replace placeholder reviews** — `src/pages/reviews/index.astro` and `src/pages/index.astro`. Do NOT publish fabricated reviews. Only use real, verifiable customer reviews.
- [ ] **Rating & review count** — `src/data/site.ts` (`rating`, `reviewCount`). Only display once backed by real reviews; otherwise remove from `reviews/index.astro` and homepage stats.

### HIGH PRIORITY
- [ ] **Hero image** — add `public/images/hero-bg.jpg` (see `public/images/README.txt`).
- [ ] **Open Graph image** — add `public/og-default.jpg` (1200×630).
- [ ] **Self-hosted fonts** — add `public/fonts/PlusJakartaSans-Variable.woff2` and `public/fonts/Inter-Variable.woff2` (see `public/styles/fonts.css`). Until added, `system-ui` fallback is used.
- [ ] **Form handler** — confirm Netlify Forms works or wire up your own (`src/components/QuoteForm.astro`).
- [ ] **Years in business / roofs completed / founded year** — verify in `src/data/site.ts`.
- [ ] **Social links** — `src/data/site.ts` (`social.facebook`, `instagram`, `google`).

### MEDIUM PRIORITY
- [ ] **Google Analytics 4** — uncomment + set `G-XXXXXXXXXX` in `src/layouts/BaseLayout.astro`.
- [ ] **Google Search Console** — add verification meta tag in `src/components/SEO.astro`.
- [ ] **Google Maps embed** — `src/pages/contact/index.astro` (map placeholder).
- [ ] **Review links** — Google/Facebook review URLs in `src/pages/reviews/index.astro`.
- [ ] **Company story / team photos** — `src/pages/about/index.astro`.

### NICE TO HAVE
- [ ] Project/portfolio photos in `public/images/`.
- [ ] Verify all service and location copy reflects your actual business.

> Tip: run a search for `TODO` across the project to find every placeholder (see Section 8).

---

## 5. Where to Add Photos

All images go in `public/`:
- `public/images/hero-bg.jpg` — homepage hero background.
- `public/og-default.jpg` — default social share image (1200×630).
- `public/images/` — any additional team/portfolio photos.

See `public/images/README.txt` for sizes and guidance. Use only images you own or are licensed to use, and compress them for fast loading.

---

## 6. How to Add a Blog Post

1. Create a new Markdown file in `src/content/blog/`, e.g. `my-new-post.md`.
2. Add frontmatter matching the schema in `src/content/blog/config.ts`:

```markdown
---
title: "Your Post Title"
description: "A 1–2 sentence summary for search results and the blog grid."
date: 2026-05-01
author: "OKC Roofing Services"
keywords:
  - "keyword one"
  - "keyword two"
featured: false
imageAlt: "Describe the image if you add one"
# image: "/images/my-post.jpg"   # optional
---

Write your content in Markdown here. Use ## and ### headings, **bold**,
lists, and tables — they're all styled automatically on the post page.
```

3. The post is automatically added to the blog index (`/blog/`) and gets its own page at `/blog/my-new-post/`. The most recent `featured: true` post appears in the large featured slot.

---

## 7. Connecting Forms, GA4 & Search Console

**Forms:** The quote/contact forms (`src/components/QuoteForm.astro`) are set up for Netlify Forms. After deploying to Netlify, set up email/Slack notifications under Site settings → Forms. To switch providers, change the `<form>` action/method and remove the `data-netlify` attributes.

**Google Analytics 4:** Open `src/layouts/BaseLayout.astro`, uncomment the GA snippet in `<head>`, and replace `G-XXXXXXXXXX` with your Measurement ID. The commented example also includes click-to-call conversion tracking.

**Google Search Console:** Open `src/components/SEO.astro`, uncomment the verification `<meta>` tag, and paste your verification code. After deploying, submit `https://okcroofingservices.com/sitemap-index.xml` in Search Console.

---

## 8. Complete List of TODOs

Run this to see every TODO in the codebase:

```bash
grep -rn "TODO" src/ public/
```

Summary of where they live:
- `src/data/site.ts` — phone, email, address, ZIP, license number, years in business, roofs completed, founded year, rating/review data, social URLs.
- `src/components/SEO.astro` — Search Console verification meta tag.
- `src/components/Hero.astro` — real hero image.
- `src/components/QuoteForm.astro` — form handler / notification destination.
- `src/components/TrustBar.astro` — verify "15+ Yrs Experience".
- `src/components/TestimonialCard.astro` — replace placeholder reviews.
- `src/layouts/BaseLayout.astro` — GA4 / GTM snippet, font files.
- `src/pages/index.astro` — placeholder testimonials, stats verification, license.
- `src/pages/about/index.astro` — company story, team photos, years in business.
- `src/pages/contact/index.astro` — Google Maps embed.
- `src/pages/reviews/index.astro` — placeholder reviews, rating, review links.
- `src/components/Footer.astro` — placeholder business info disclaimer.
- `public/images/README.txt` — list of required images.
- `public/styles/fonts.css` — font file download instructions.

---

## Important Note on Accuracy

This site ships with **placeholder business details and placeholder reviews**. Per ethical and legal best practice, **do not publish fabricated reviews, ratings, license numbers, or certifications.** Replace all placeholders with real, verifiable information before going live.
