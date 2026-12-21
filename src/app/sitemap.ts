import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://byronuni.github.io/taloscalc";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/sanity-timer/",
    "/pull-calculator/",
    "/weapon-calculator/",
    "/about/",
    "/contact/",
    "/privacy-policy/",
    "/terms/",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route === "" ? "/" : route}`,
    lastModified: new Date("2026-12-21"),
    changeFrequency: route.includes("calculator") || route.includes("timer") ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.includes("timer") || route.includes("calculator") ? 0.9 : 0.4,
  }));
}
