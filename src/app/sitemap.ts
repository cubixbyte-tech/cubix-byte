import type { MetadataRoute } from "next";
import { serviceRoutes } from "@/content/services/registry";

const routes = [
  "",
  ...serviceRoutes
    .filter(({ publication }) => publication === "published")
    .map(({ href }) => href),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `https://cubixbyte.com${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/contact" ? 0.9 : 0.8,
  }));
}
