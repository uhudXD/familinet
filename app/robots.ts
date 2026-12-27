import type { MetadataRoute } from "next"

import { siteIsIndexable, siteOrigin } from "@/lib/site"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: siteIsIndexable ? `${siteOrigin}/sitemap.xml` : undefined,
  }
}
