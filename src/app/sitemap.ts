import type { MetadataRoute } from "next";
import { SOLUTIONS } from "@/data/solutions";

const siteUrl = "https://www.olumeriumfinance.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/about/vision",
    "/about/mission",
    "/about/values",
    "/solutions",
    "/sectors",
    "/approach",
    "/partners",
    "/contact",
    "/mentions-legales",
    "/confidentialite",
    "/cookies",
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.7,
  }));

  const solutionRoutes = SOLUTIONS.map((s) => ({
    url: `${siteUrl}/solutions/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...solutionRoutes];
}
