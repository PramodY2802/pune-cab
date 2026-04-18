import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";

const STATIC_ROUTES = [
  "",
  "/pune-to-mumbai-cab",
  "/pune-to-nashik-cab",
  "/pune-to-shirdi-cab",
  "/pune-to-kolhapur-cab",
  "/pune-to-solapur-cab",
  "/pune-to-sangli-cab",
  "/pune-to-aurangabad-cab",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return STATIC_ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "daily" : "weekly",
    priority: path === "" ? 1 : 0.8,
  }));
}
