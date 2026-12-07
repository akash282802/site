import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = "2026-12-01T00:00:00.000Z";

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: "/", lastModified: updated, changeFrequency: "weekly", priority: 1 },
    {
      url: "/pricing",
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "/about",
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "/contact",
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "/blog",
      lastModified: updated,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: "/changelog",
      lastModified: updated,
      changeFrequency: "weekly",
      priority: 0.5,
    },
    {
      url: "/privacy",
      lastModified: updated,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: "/terms",
      lastModified: updated,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `/blog/${post.slug}`,
    lastModified: post.date,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...postRoutes].map((route) => ({
    ...route,
    url: `${site.url}${route.url}`,
  }));
}
