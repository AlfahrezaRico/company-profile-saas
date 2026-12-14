import { MetadataRoute } from "next";
import { API_BASE_URL } from "@/config/api";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.ptalkarimjayaabadi.com";

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/portofolio`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/articles`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];

  const portfolioRoutes: MetadataRoute.Sitemap = [];

  try {
    const resPortfolio = await fetch(`${API_BASE_URL}/api/portfolio`, {
      next: { revalidate: 3600 },
    });
    if (resPortfolio.ok) {
      const projects = await resPortfolio.json();
      if (Array.isArray(projects)) {
        for (const project of projects) {
          if (project && project.slug) {
            portfolioRoutes.push({
              url: `${baseUrl}/portofolio/${project.slug}`,
              lastModified: project.updatedAt ? new Date(project.updatedAt) : new Date(),
              changeFrequency: "monthly",
              priority: 0.6,
            });
          }
        }
      }
    }
  } catch {
    // Abaikan bila endpoint portofolio belum aktif
  }

  try {
    const res = await fetch(`${API_BASE_URL}/api/articles?status=PUBLISHED`, {
      next: { revalidate: 3600 },
    });
    if (res.ok) {
      const articles = await res.json();
      if (Array.isArray(articles)) {
        const articleRoutes: MetadataRoute.Sitemap = articles.map((art: any) => ({
          url: `${baseUrl}/articles/${art.slug}`,
          lastModified: art.updatedAt ? new Date(art.updatedAt) : new Date(),
          changeFrequency: "weekly",
          priority: 0.7,
        }));
        return [...staticRoutes, ...portfolioRoutes, ...articleRoutes];
      }
    }
  } catch {
    // Fallback jika API belum aktif saat build
  }

  return [...staticRoutes, ...portfolioRoutes];
}
