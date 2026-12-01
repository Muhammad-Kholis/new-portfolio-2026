import type { MetadataRoute } from "next"
import { profileData } from "@/data/profile"

export default function robots(): MetadataRoute.Robots {
  const baseUrl = profileData.website.replace(/\/$/, "")

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  }
}
