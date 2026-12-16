import { SITE, absoluteUrl } from "./site";
import { CITIES } from "@/content/cities";
import type { Faq } from "@/content/services";

export const BUSINESS_ID = absoluteUrl("/#entreprise");

export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Electrician",
    "@id": BUSINESS_ID,
    name: SITE.name,
    url: absoluteUrl("/"),
    image: absoluteUrl("/images/og.jpg"),
    logo: absoluteUrl("/images/logo-512.png"),
    description:
      "Électricien à Gratentour, au nord de Toulouse : rénovation électrique, mise aux normes, tableau, dépannage, éclairage, domotique, VMC et bornes de recharge.",
    telephone: SITE.phoneIntl,
    email: SITE.email,
    foundingDate: SITE.founded,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      postalCode: SITE.address.postalCode,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      addressCountry: SITE.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    openingHoursSpecification: SITE.hoursSchema.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: CITIES.map((c) => ({ "@type": "City", name: c.name })),
    ...(SITE.googleMapsUrl ? { sameAs: [SITE.googleMapsUrl] } : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#site"),
    name: SITE.name,
    url: absoluteUrl("/"),
    inLanguage: "fr-FR",
    publisher: { "@id": BUSINESS_ID },
  };
}

export function faqSchema(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export type Crumb = { name: string; href: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.href),
    })),
  };
}

export function serviceSchema(opts: { name: string; description: string; url: string; area?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.url),
    provider: { "@id": BUSINESS_ID },
    areaServed: opts.area ? { "@type": "City", name: opts.area } : { "@type": "AdministrativeArea", name: "Occitanie" },
  };
}
