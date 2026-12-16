import type { MetadataRoute } from "next";
import { articles } from "@/lib/content";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", "/services/", "/work/", "/industries/", "/about/", "/resources/", "/contact/", "/privacy/", "/terms/"];
  return [
    ...staticRoutes.map((route) => ({ url: `${site.url}${route}`, lastModified: new Date(), changeFrequency: route === "/" ? "weekly" as const : "monthly" as const, priority: route === "/" ? 1 : 0.7 })),
    ...services.map((service) => ({ url: `${site.url}/services/${service.slug}/`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...articles.map((article) => ({ url: `${site.url}/resources/${article.slug}/`, lastModified: new Date(article.date), changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
