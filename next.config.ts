import type { NextConfig } from "next";
import { ASSET_VERSION } from "./src/lib/asset-version";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Coming-soon branch: every page sends visitors to the one page at / until launch. Temporary (307) so search engines keep
  // the real URLs for the launch. Left alone: the team area, sign-in, API routes (the Stripe webhook), the privacy page the
  // sign-up links to, and anything with a file extension (images, robots.txt, the sitemap).
  async redirects() {
    return [
      { source: "/:path((?!api/|admin|auth/|_next/|privacy$)[^.]+)", destination: "/", permanent: false },
      { source: "/llms.txt", destination: "/", permanent: false },
      { source: "/merchant-feed.xml", destination: "/", permanent: false },
      { source: "/price-list.pdf", destination: "/", permanent: false },
    ];
  },
  images: {
    // Team portraits are served at 90; everything else stays at the default 75.
    qualities: [65, 75, 90],
    formats: ["image/avif", "image/webp"],
    // Photos carry ?v=<ASSET_VERSION> so replaced files get new URLs; only that exact query (or none) is optimised.
    localPatterns: [
      { pathname: "/**", search: "" },
      { pathname: "/**", search: `?v=${ASSET_VERSION}` },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
