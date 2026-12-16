import type { Metadata } from "next";
import { SITE } from "./site";

const DEFAULT_IMAGE = { url: "/images/og.jpg", width: 1200, height: 630, alt: "E-CONNEX, électricien à Toulouse" };

/**
 * Métadonnées complètes d'une page : titre, description, canonical, Open Graph, Twitter.
 * Titres : 60 caractères max. Descriptions : 120 à 158 caractères.
 */
export function pageMeta({
  title,
  description,
  path,
  image,
  imageAlt,
  type = "website",
  publishedTime,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  noindex?: boolean;
}): Metadata {
  const images = image ? [{ url: image, alt: imageAlt ?? title }] : [DEFAULT_IMAGE];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "fr_FR",
      siteName: SITE.name,
      title,
      description,
      url: path,
      images,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Ajoute « | E-CONNEX » seulement si le titre reste sous 60 caractères. */
export function withBrand(title: string, max = 60) {
  const branded = `${title} | E-CONNEX`;
  return branded.length <= max ? branded : title;
}
