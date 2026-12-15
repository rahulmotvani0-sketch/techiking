import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE_URL = "https://techiking.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/services/",
    "/industries/",
    "/work/",
    "/security/",
    "/about/",
    "/resources/",
    "/contact/",
    "/privacy/",
    "/terms/",
  ];
  const lastModified = new Date("2026-12-15T00:00:00.000Z");

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
