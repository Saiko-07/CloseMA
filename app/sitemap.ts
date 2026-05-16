import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://closema.com"
  
  const roles = [
    "digital-marketing",
    "script-writing",
    "blogging",
    "video-editing",
    "2d-3d-rendering",
    "photo-videography",
  ]

  const roleUrls = roles.map((role) => ({
    url: `${baseUrl}/roles/${role}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }))

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...roleUrls,
  ]
}
