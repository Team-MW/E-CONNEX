import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES, getService } from "@/content/services";
import { CITIES, getCity } from "@/content/cities";
import { CityPage } from "@/components/CityPage";
import { ServicePage } from "@/components/ServicePage";

// Une seule route dynamique à la racine sert les pages services (URLs historiques
// type /renovation-electrique-toulouse/) et les pages villes (/electricien-montauban/).
export function generateStaticParams() {
  return [...SERVICES.map((s) => ({ slug: s.slug })), ...CITIES.map((c) => ({ slug: c.slug }))];
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;

  const service = getService(slug);
  if (service) {
    return {
      title: service.metaTitle,
      description: service.metaDescription,
      alternates: { canonical: `/${service.slug}/` },
      openGraph: { title: service.metaTitle, description: service.metaDescription, url: `/${service.slug}/`, images: [{ url: service.image ?? "/images/og.jpg" }] },
    };
  }

  const city = getCity(slug);
  if (city) {
    const title =
      city.tier === "proche"
        ? `Électricien ${city.prep} (${city.postalCode}) – Dépannage, rénovation, tableau | E-CONNEX`
        : `Électricien ${city.prep} (${city.postalCode}) – Rénovation, tableau, borne | E-CONNEX`;
    const description =
      city.tier === "proche"
        ? `Électricien ${city.prep} : dépannage, rénovation électrique, remplacement de tableau, mise aux normes et borne de recharge. Devis gratuit, garantie décennale. Tél. 07 60 78 14 16.`
        : `Électricien ${city.prep} pour vos chantiers planifiés : rénovation électrique, tableau, mise aux normes NF C 15-100, borne de recharge. Devis gratuit et détaillé.`;
    return {
      title,
      description,
      alternates: { canonical: `/${city.slug}/` },
      openGraph: { title, description, url: `/${city.slug}/` },
    };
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
