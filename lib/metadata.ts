import type { Metadata } from "next";
import { siteConfig, type PageIntro } from "@/lib/data";

/**
 * Per-page title, description, canonical URL, OpenGraph and Twitter tags.
 * Relative URLs resolve against `metadataBase`. The OpenGraph/Twitter image is
 * the root `opengraph-image` route, inherited automatically.
 */
export function titledMetadata(
  meta: { title: string; description: string },
  path: string,
): Metadata {
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: `${meta.title} | ${siteConfig.name}`,
      description: meta.description,
      url: path,
    },
    twitter: {
      card: "summary_large_image",
      title: `${meta.title} | ${siteConfig.name}`,
      description: meta.description,
    },
  };
}

/** Same, using a page intro's eyebrow as the title. */
export function pageMetadata(intro: PageIntro, path: string): Metadata {
  return titledMetadata(
    { title: intro.eyebrow, description: intro.description },
    path,
  );
}
