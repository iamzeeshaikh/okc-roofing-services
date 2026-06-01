IMAGES NEEDED FOR OKC ROOFING SERVICES
======================================

Place real, high-quality, properly licensed photos here before launch.
Recommended: photos of YOUR OWN completed OKC roofing projects and crew.

REQUIRED
--------
hero-bg.jpg
  - Used as the homepage hero background.
  - Recommended size: 1920x1080 (or larger), optimized/compressed JPG (<300KB ideal).
  - Subject: a finished roof, a roofing crew at work, or an attractive OKC home.
  - Referenced in: src/components/Hero.astro and preloaded in BaseLayout when preloadHero=true.

og-default.jpg
  - Default Open Graph / social share image.
  - Recommended size: 1200x630.
  - Place in public/ root (not in /images/): public/og-default.jpg
  - Referenced in: src/components/SEO.astro (default ogImage).

RECOMMENDED (optional, for richer pages)
----------------------------------------
- about-team.jpg        Team / crew photo for the About page (TODO placeholder noted there).
- project-1.jpg ...     Portfolio / gallery photos of real completed jobs.
- service photos        Close-ups of hail damage, metal roofing, gutters, etc.

FONTS (separate, see public/fonts/)
-----------------------------------
The site references self-hosted fonts in public/styles/fonts.css:
  public/fonts/PlusJakartaSans-Variable.woff2
  public/fonts/Inter-Variable.woff2
Download and place these; until then system-ui fallback is used automatically.

NOTES
-----
- Only use images you own or are licensed to use. Do not use copyrighted images
  without permission. Avoid generic stock photos of non-OKC homes if possible.
- Compress images (e.g. squoosh.app) for fast load times.
