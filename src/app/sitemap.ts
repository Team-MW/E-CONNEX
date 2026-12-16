import type { MetadataRoute } from "next";
import { SERVICES } from "@/content/services";
import { CITIES } from "@/content/cities";
import { GUIDES } from "@/content/guides";
import { absoluteUrl } from "@/lib/site";

// Date fixe : à mettre à jour lors des modifications de contenu.
const LAST_UPDATE = "2026-12-16";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: absoluteUrl(path),
    lastModified: LAST_UPDATE,
    changeFrequency,
    priority,
  });

  return [
    page("/", 1, "weekly"),
    page("/services/", 0.9),
    ...SERVICES.map((s) => page(`/${s.slug}/`, 0.9)),
    page("/zones-intervention/", 0.8),
    ...CITIES.map((c) => page(`/${c.slug}/`, c.tier === "proche" ? 0.8 : 0.6)),
    page("/realisations/", 0.7),
    page("/a-propos/", 0.6),
    page("/faq/", 0.6),
    page("/conseils/", 0.6),
    ...GUIDES.map((g) => ({ ...page(`/conseils/${g.slug}/`, 0.5), lastModified: g.date })),
    page("/contact/", 0.7),
    page("/mentions-legales/", 0.2, "yearly"),
  ];
}
