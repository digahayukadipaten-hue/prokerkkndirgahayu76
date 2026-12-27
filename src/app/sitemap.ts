import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://desadirgahayu.com";

  return [
    {
      url: baseUrl,
      lastModified: "2026-12-27",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/profil`,
      lastModified: "2026-12-27",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/wilayah`,
      lastModified: "2026-12-27",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/pertanian`,
      lastModified: "2026-12-27",
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/kontak`,
      lastModified: "2026-12-27",
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
