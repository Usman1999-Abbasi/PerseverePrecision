import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/products/hrms",
    "/products/cpms",
    "/solutions/ai-agents",
    "/about",
    "/contact",
  ].map((path) => ({
    url: `https://persevereprecision.com${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
