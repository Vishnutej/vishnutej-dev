import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { siteConfig } from "@/data/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl;
  const posts = getAllPosts();

  const blogUrls: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    { url: base,           lastModified: new Date(), changeFrequency: "weekly",  priority: 1.0 },
    { url: `${base}/blog`, lastModified: new Date(), changeFrequency: "weekly",  priority: 0.8 },
    ...blogUrls,
  ];
}
