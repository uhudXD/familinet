import type { MetadataRoute } from "next"

import { indexablePaths, siteIsIndexable, siteOrigin } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteIsIndexable) return []

  return indexablePaths.map((path) => ({
    url: new URL(path, siteOrigin).href,
  }))
}
