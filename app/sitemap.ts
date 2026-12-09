import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/schemes";
import { BLOG_POSTS } from "@/data/blog-posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/e-bike-balloting-result",
    "/honhaar-scholarship-2026",
    "/e-bike-scheme-phase-3",
    "/apni-chhat-apna-ghar",
    "/pm-laptop-scheme",
    "/kisan-tractor-scheme",
    "/bisp-8171",
    "/status-check",
    "/all-schemes",
    "/blog",
    "/about-us",
    "/contact-us",
    "/privacy-policy",
    "/disclaimer",
    "/terms",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_CONFIG.url}${route}/`,
    lastModified: new Date("2026-12-02"),
    changeFrequency: route === "" || route === "/blog" ? "daily" : "weekly",
    priority:
      route === ""
        ? 1.0
        : route.includes("honhaar") || route.includes("e-bike") || route === "/blog"
        ? 0.9
        : 0.7,
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE_CONFIG.url}/blog/${post.slug}/`,
    lastModified: new Date("2026-12-02"),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticEntries, ...blogEntries];
}
