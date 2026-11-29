/**
 * SEO — shared metadata builders.
 * Replace the OG image at /public/images/og-default.jpg (1200×630) with real
 * brand artwork. Until then the route at /opengraph-image generates one.
 */
import type { Metadata } from "next";
import { BRAND } from "@/config/site";

export const SITE_URL = BRAND.url.replace(/\/$/, "");

type PageMetaInput = {
  title: string;
  description: string;
  /** Path with a leading slash, e.g. "/fan-card". */
  path: string;
  /** Overrides the generated OG image. */
  image?: string;
  /** Set true on legal/utility pages that should stay out of search results. */
  noIndex?: boolean;
};

export function pageMetadata({
  title,
  description,
  path,
  image,
  noIndex,
}: PageMetaInput): Metadata {
  const url = `${SITE_URL}${path}`;
  const fullTitle = `${title} | ${BRAND.name}`;
  const images = image ? [{ url: image, width: 1200, height: 630, alt: title }] : undefined;

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "website",
      siteName: BRAND.name,
      title: fullTitle,
      description,
      url,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: image ? [image] : undefined,
    },
  };
}

/** Organization + WebSite structured data for the homepage. */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND.name,
    url: SITE_URL,
    description: `${BRAND.name} — ${BRAND.tagline}`,
    sameAs: [],
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
