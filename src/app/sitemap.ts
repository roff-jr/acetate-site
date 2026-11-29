import type { MetadataRoute } from "next";
import { LEGAL_LINKS, NAV_LINKS } from "@/config/site";
import { SITE_URL } from "@/lib/seo";

/** Clean URLs, one entry per page. New pages added to NAV_LINKS appear here. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const priority: Record<string, number> = {
    "/": 1,
    "/membership": 0.95,
    "/fan-card": 0.95,
    "/partnership": 0.9,
    "/events": 0.8,
    "/music": 0.7,
    "/about": 0.7,
    "/community": 0.6,
    "/faq": 0.6,
    "/contact": 0.8,
  };

  return [
    ...NAV_LINKS.map((link) => ({
      url: `${SITE_URL}${link.href === "/" ? "" : link.href}`,
      lastModified: now,
      changeFrequency: (link.href === "/events" ? "weekly" : "monthly") as
        | "weekly"
        | "monthly",
      priority: priority[link.href] ?? 0.5,
    })),
    ...LEGAL_LINKS.map((link) => ({
      url: `${SITE_URL}${link.href}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
