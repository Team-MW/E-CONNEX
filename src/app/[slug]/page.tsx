import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES, getService } from "@/content/services";
import { CITIES, getCity, type City } from "@/content/cities";
import { pageMeta, withBrand } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { CityPage } from "@/components/CityPage";
import { ServicePage } from "@/components/ServicePage";

// Toute la page dépend du slug : pas d’App Shell commun à partager entre les liens.
// Les pages sont pré-rendues (generateStaticParams), la navigation reste rapide.
export const instant = false;

// Une seule route dynamique à la racine sert les pages services (URLs historiques
// type /renovation-electrique-toulouse/) et les pages villes (/electricien-montauban/).
export function generateStaticParams() {
  return [...SERVICES.map((s) => ({ slug: s.slug })), ...CITIES.map((c) => ({ slug: c.slug }))];
}

function lc(s: string) {
  return /^[A-ZÉ][a-zé]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s;
}

/** Titre ≤ 60 caractères et description 120–158 caractères, différents pour chaque ville. */
function cityMeta(city: City) {
  const head = `Électricien ${city.prep} (${city.postalCode})`;
  const titles =
    city.tier === "proche"
      ? [`${head} : dépannage, rénovation`, `${head} : dépannage`, head]
      : [`${head} : rénovation, tableau, borne`, `${head} : rénovation, tableau`, `${head} : rénovation`, head];
  const title = withBrand(titles.find((t) => t.length <= 60) ?? head);

  const focus = city.focus.map((s) => lc(getService(s)!.shortName)).filter((s) => s !== "dépannage");
  const build = (n: number) =>
    city.tier === "proche"
      ? `${head} : dépannage aux heures d’ouverture, ${focus.slice(0, n).join(", ")}. Devis gratuit. Tél. ${SITE.phone}.`
      : `${head} : chantiers préparés, ${focus.slice(0, n).join(", ")}. Visite et devis gratuits, devis détaillé poste par poste.`;
  let n = focus.length;
  let description = build(n);
  while (description.length > 158 && n > 1) description = build(--n);
  return { title, description };
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;

  const service = getService(slug);
  if (service) {
    return pageMeta({
      title: service.metaTitle,
      description: service.metaDescription,
      path: `/${service.slug}/`,
      image: service.image,
      imageAlt: service.imageAlt,
    });
  }

  const city = getCity(slug);
  if (city) {
    const { title, description } = cityMeta(city);
    return pageMeta({ title, description, path: `/${city.slug}/` });
  }

  return {};
}

export default async function SlugPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;

  const service = getService(slug);
  if (service) return <ServicePage service={service} />;

  const city = getCity(slug);
  if (city) return <CityPage city={city} />;

  notFound();
}
