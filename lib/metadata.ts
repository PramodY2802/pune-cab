import type { Metadata } from "next";
import { SITE_URL, SITE_NAME, SEO_KEYWORDS } from "./site-config";

interface PageMetadataParams {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

/**
 * Generates production-ready metadata for route pages.
 * Used for canonical URL, Open Graph, and Twitter cards.
 */
export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: PageMetadataParams): Metadata {
  const canonicalUrl = `${SITE_URL}${path}`;

  return {
    title,
    description,
    keywords: [...SEO_KEYWORDS, ...keywords],
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: SITE_NAME,
      title,
      description,
      // Add images: [...] when og-image.jpg is available in public/
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
