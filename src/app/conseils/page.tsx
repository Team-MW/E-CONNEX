import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GUIDES } from "@/content/guides";
import { CtaBand } from "@/components/sections";
import { ArrowRight, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Conseils d'électricien : dépannage, rénovation, bornes | E-CONNEX",
  description:
    "Guides pratiques rédigés par un électricien toulousain : disjoncteur qui saute, signes d'une installation à rénover, borne de recharge en copropriété.",
  alternates: { canonical: "/conseils/" },
};

export default function GuidesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Conseils", href: "/conseils/" }]}
        eyebrow="Conseils"
        title="Comprendre son installation électrique."
        intro="Des guides courts et concrets pour savoir quoi faire, quoi surveiller, et quand appeler un électricien."
      />
      <section className="py-20 sm:py-28">
        <ul className="container-site grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((g) => (
            <li key={g.slug}>
              <Link href={`/conseils/${g.slug}/`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden bg-graphite">
                  <Image src={g.image} alt={g.imageAlt} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                </div>
                <p className="label mt-5 text-subtle">
                  {g.category} · {g.readingMinutes} min
                </p>
                <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.01em] group-hover:underline decoration-signal-deep decoration-2 underline-offset-[6px] text-balance">
                  {g.title}
                </h2>
                <p className="mt-3 leading-relaxed text-muted">{g.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-semibold">
                  Lire le guide
                  <ArrowRight />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
