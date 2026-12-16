import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { blurProps } from "@/content/blur";
import Link from "next/link";
import { GUIDES } from "@/content/guides";
import { CtaBand } from "@/components/sections";
import { ArrowRight, PageHeader } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "Conseils d’électricien : pannes, rénovation, bornes",
  description:
    "Guides pratiques d’un électricien de Toulouse : disjoncteur qui saute, signes d’une installation à rénover, borne de recharge en copropriété.",
  path: "/conseils/",
});

export default function GuidesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Conseils", href: "/conseils/" }]}
        title="Comprendre son installation électrique"
        intro="Des guides courts pour savoir quoi faire, quoi surveiller, et quand appeler un électricien."
      />
      <section className="py-20 sm:py-28">
        <ul className="container-site grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((g) => (
            <li key={g.slug}>
              <Link href={`/conseils/${g.slug}/`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden bg-graphite">
                  <Image src={g.image} alt={g.imageAlt} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" {...blurProps(g.image)} />
                </div>
                <p className="label mt-5 text-subtle">
                  {g.category} · {g.readingMinutes} min
                </p>
                <h2 className="t-h3 mt-3 group-hover:underline decoration-2 underline-offset-4">
                  {g.title}
                </h2>
                <p className="t-body mt-3">{g.excerpt}</p>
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
