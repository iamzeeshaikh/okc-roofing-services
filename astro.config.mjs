// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  output: "static",
  site: "https://okcroofingservices.com",
  trailingSlash: "always",
  integrations: [
    // Fixed lastmod (not new Date()) so URLs don't reset their last-modified on
    // every build, which Google learns to distrust. Bump on real content updates.
    sitemap({ lastmod: new Date("2026-07-10") }),
    tailwind(),
  ],
  image: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "picsum.photos" },
    ],
  },
});
