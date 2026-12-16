import type { Metadata } from "next";
import Image from "next/image";
import { BEFORE_AFTER, PHOTOS } from "@/content/realisations";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { CtaBand } from "@/components/sections";
import { Eyebrow, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Réalisations – Électricien à Toulouse, avant / après | E-CONNEX",
  description:
    "Chantiers réalisés par E-CONNEX : tableaux électriques repérés, éclairages LED encastrés, niches éclairées, éclairage extérieur, boutiques. Photos avant / après.",
  alternates: { canonical: "/realisations/" },
};

export default function RealisationsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Réalisations", href: "/realisations/" }]}
        eyebrow="Réalisations"
        title="Des chantiers, pas des images de catalogue."
        intro="Toutes les photos de cette page sont celles de nos propres chantiers. Faites glisser les comparateurs pour voir l'avant et l'après."
      />

      <section className="py-20 sm:py-28">
        <div className="container-site">
          <Eyebrow>Avant / après</Eyebrow>
          <h2 className="h-section mt-4 text-3xl sm:text-[2.75rem]">Transformations</h2>
          <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {BEFORE_AFTER.map((b) => (
              <BeforeAfterSlider key={b.id} item={b} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-ink py-20 text-white sm:py-28">
        <div className="container-site">
          <Eyebrow className="text-white/50">Galerie</Eyebrow>
          <h2 className="h-section mt-4 text-3xl text-white sm:text-[2.75rem]">Éclairage, tableaux, finitions</h2>
          <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>figure]:mb-4">
            {PHOTOS.map((p) => (
              <figure key={p.src} className="relative break-inside-avoid overflow-hidden bg-graphite">
                <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="h-auto w-full" />
                <figcaption className="flex items-center justify-between gap-4 border-t border-line-dark bg-graphite px-4 py-3 text-sm">
                  <span className="text-white/85">{p.title}</span>
                  <span className="label text-signal">{p.tag}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Votre projet sera le prochain ?" />
    </>
  );
}
