import type { NextConfig } from "next";
import { ASSET_VERSION } from "./src/lib/asset-version";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Routes renamed by MTD_Website_Brief.md (section 5). The old URLs were live, so they redirect for good.
  async redirects() {
    return [
      { source: "/business", destination: "/cafes", permanent: true },
      { source: "/whats-in-your-cup", destination: "/why-pha", permanent: true },
      { source: "/products/bamboo-straws", destination: "/products/straws/mtd-straw-bamboo", permanent: true },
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
