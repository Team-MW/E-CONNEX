import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { blurProps } from "@/content/blur";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES, getGuide } from "@/content/guides";
import { getService } from "@/content/services";
import { absoluteUrl, SITE } from "@/lib/site";
import { BUSINESS_ID } from "@/lib/schema";
import { CtaBand } from "@/components/sections";
import { ArrowRight, Breadcrumbs, JsonLd } from "@/components/ui";
import { formatDate } from "@/lib/format";

// Toute la page dépend du slug : pas d’App Shell commun à partager entre les liens.
// Les pages sont pré-rendues (generateStaticParams), la navigation reste rapide.
export const instant = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/conseils/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return pageMeta({
    title: g.metaTitle,
    description: g.metaDescription,
    path: `/conseils/${g.slug}/`,
    image: g.image,
    imageAlt: g.imageAlt,
    type: "article",
    publishedTime: g.date,
  });
}

export default async function GuidePage({ params }: PageProps<"/conseils/[slug]">) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const service = getService(g.relatedService)!;
  const others = GUIDES.filter((o) => o.slug !== g.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: g.title,
          description: g.metaDescription,
          image: absoluteUrl(g.image),
          datePublished: g.date,
          author: { "@type": "Organization", name: SITE.name, url: absoluteUrl("/") },
          publisher: { "@id": BUSINESS_ID },
          mainEntityOfPage: absoluteUrl(`/conseils/${g.slug}/`),
        }}
      />

      <header className="border-b border-line bg-surface">
        <div className="container-site pt-8 pb-14 sm:pb-20">
          <Breadcrumbs crumbs={[{ name: "Conseils", href: "/conseils/" }, { name: g.category, href: `/conseils/${g.slug}/` }]} />
          <div className="mt-12 max-w-4xl sm:mt-16">
            <p className="text-[0.95rem] text-body">
              {g.category} · {g.readingMinutes} min de lecture · <time dateTime={g.date}>{formatDate(g.date)}</time>
            </p>
            <h1 className="t-display mt-4 lg:!text-[4rem]">{g.title}</h1>
            <p className="t-lead mt-7 max-w-2xl">{g.excerpt}</p>
          </div>
        </div>
      </header>

      <div className="container-site grid gap-14 py-16 sm:py-20 lg:grid-cols-12">
        <article className="prose-site lg:col-span-8">
          <figure className="relative mb-12 aspect-[16/9] overflow-hidden bg-graphite">
            <Image src={g.image} alt={g.imageAlt} fill preload fetchPriority="high" sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" {...blurProps(g.image)} />
          </figure>
          {g.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paragraphs?.slice(0, s.list ? 1 : undefined).map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
              {s.list && (
                <ul>
                  {s.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              )}
              {s.list && s.paragraphs?.slice(1).map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
            </section>
          ))}
        </article>

        <aside className="lg:col-span-4">
          <div className="sticky top-28 space-y-6">
            <div className="border border-ink bg-surface p-7">
              <p className="text-[0.9rem] font-semibold text-muted">Service associé</p>
              <h2 className="t-h3 mt-2">{service.name}</h2>
              <p className="t-body mt-3 !text-[0.98rem]">{service.summary}</p>
              <Link href={`/${service.slug}/`} className="btn-ink mt-6 w-full">
                Voir le détail
                <ArrowRight />
              </Link>
            </div>
            <div className="border border-line bg-surface p-7">
              <p className="text-[0.9rem] font-semibold text-muted">À lire aussi</p>
              <ul className="mt-4 space-y-4">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link href={`/conseils/${o.slug}/`} className="font-semibold leading-snug hover:underline">
                      {o.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>

      <CtaBand />
    </>
  );
}
