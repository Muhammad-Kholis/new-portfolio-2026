import type { MetadataRoute } from "next"
import { activityList, getActivityHref } from "@/data/activity"
import { profileData } from "@/data/profile"
import { getProjectHref, projectsData } from "@/data/projects"

const SITE_LAST_MODIFIED = "2026-12-30"

function toAbsoluteUrl(baseUrl: string, path: string): string {
  if (/^https?:\/\//i.test(path)) return path
  const normalized = path.startsWith("/") ? path : `/${path}`
  return `${baseUrl}${encodeURI(normalized)}`
}

function getActivityLastModified(period: string): string {
  const years = period.match(/\b(19|20)\d{2}\b/g)
  if (!years || years.length === 0) return SITE_LAST_MODIFIED
  return `${years[years.length - 1]}-01-01`
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = profileData.website.replace(/\/$/, "")

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/projects/it`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/projects/design`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/projects/editing`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/projects/photography`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/activity`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/gallery`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.7,
    },
  ]

  const projectRoutes: MetadataRoute.Sitemap = projectsData.map((project) => ({
    url: `${baseUrl}${getProjectHref(project)}`,
    lastModified: `${project.year}-01-01`,
    changeFrequency: "monthly",
    priority: project.featured ? 0.85 : 0.7,
    ...(project.coverImage
      ? { images: [toAbsoluteUrl(baseUrl, project.coverImage)] }
      : {}),
  }))

  const activityRoutes: MetadataRoute.Sitemap = activityList.map((item) => ({
    url: `${baseUrl}${getActivityHref(item)}`,
    lastModified: getActivityLastModified(item.period),
    changeFrequency: "monthly",
    priority: 0.7,
  }))

  return [...staticRoutes, ...projectRoutes, ...activityRoutes]
}
