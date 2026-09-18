// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  output: "static",
  site: "https://okcroofingservices.com",
  trailingSlash: "always",
  // The sitemap is src/pages/sitemap.xml.ts, not @astrojs/sitemap: that
  // integration always emits a sitemap-index.xml plus child sitemap-0.xml, and
  // the portfolio convention is exactly one flat urlset at /sitemap.xml.
  integrations: [tailwind()],
  image: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "picsum.photos" },
    ],
  },
});
