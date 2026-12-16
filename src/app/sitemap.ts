import type { MetadataRoute } from "next";
import { SERVICES } from "@/content/services";
import { CITIES } from "@/content/cities";
import { GUIDES } from "@/content/guides";
import { BEFORE_AFTER, PHOTOS } from "@/content/realisations";
import { absoluteUrl } from "@/lib/site";

// Date de dernière mise à jour du contenu : à changer quand les textes évoluent.
const LAST_UPDATE = "2026-12-16";

type Freq = "weekly" | "monthly" | "yearly";

function entry(path: string, priority: number, changeFrequency: Freq = "monthly", images: string[] = [], lastModified = LAST_UPDATE) {
  return {
    url: absoluteUrl(path),
    lastModified,
    changeFrequency,
    priority,
    ...(images.length ? { images: images.map(absoluteUrl) } : {}),
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const afters = BEFORE_AFTER.map((b) => b.after);

  return [
    entry("/", 1, "weekly", ["/images/realisations/maison-neuve-eclairage-exterieur.webp", ...afters]),
    entry("/services/", 0.9, "monthly", SERVICES.flatMap((s) => (s.image ? [s.image] : []))),
    ...SERVICES.map((s) =>
      entry(`/${s.slug}/`, 0.9, "monthly", [
        ...(s.image ? [s.image] : []),
        ...BEFORE_AFTER.filter((b) => b.service === s.slug).map((b) => b.after),
      ]),
    ),
    entry("/zones-intervention/", 0.8),
    ...CITIES.map((c) => entry(`/${c.slug}/`, c.tier === "proche" ? 0.8 : 0.6)),
    entry("/realisations/", 0.7, "monthly", [...afters, ...PHOTOS.map((p) => p.src)]),
    entry("/a-propos/", 0.6),
    entry("/faq/", 0.6),
    entry("/conseils/", 0.6),
    ...GUIDES.map((g) => entry(`/conseils/${g.slug}/`, 0.5, "yearly", [g.image], g.date)),
    entry("/contact/", 0.7),
    entry("/mentions-legales/", 0.2, "yearly"),
  ];
}
