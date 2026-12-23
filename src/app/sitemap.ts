import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** Coming-soon branch: the one page. The full sitemap is on the tag launch-ready-2026-12. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  return [{ url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 }];
}
