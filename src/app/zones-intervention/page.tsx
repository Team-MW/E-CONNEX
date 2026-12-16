import type { Metadata } from "next";
import Link from "next/link";
import { CITIES, DEPARTMENTS } from "@/content/cities";
import { CtaBand } from "@/components/sections";
import { ArrowRight, Check, Eyebrow, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Zones d'intervention – Électricien Toulouse, Occitanie, Béarn | E-CONNEX",
  description:
    "E-CONNEX intervient à Toulouse et dans le nord de l'agglomération (dépannage) et en Occitanie jusqu'à Pau (chantiers planifiés) : Haute-Garonne, Tarn-et-Garonne, Tarn, Gers, Ariège, Aude, Hautes-Pyrénées.",
  alternates: { canonical: "/zones-intervention/" },
};

export default function ZonesPage() {
  const near = CITIES.filter((c) => c.tier === "proche");

  return (
    <>
      <PageHeader
        crumbs={[{ name: "Zones d'intervention", href: "/zones-intervention/" }]}
        eyebrow="Zones d'intervention"
        title="De Toulouse au Béarn."
        intro="Notre siège est à Gratentour, au nord de Toulouse. Nous distinguons honnêtement deux secteurs : celui où nous pouvons dépanner, et celui où nous menons des chantiers planifiés."
      />

      <section className="py-20 sm:py-28">
        <div className="container-site grid gap-px border border-line bg-line lg:grid-cols-2">
          <div className="bg-white p-8 sm:p-12">
            <p className="label text-subtle">Secteur 1</p>
            <h2 className="h-section mt-4 text-3xl sm:text-4xl">Toulouse et nord de l&apos;agglomération</h2>
            <ul className="mt-6 space-y-2.5 text-[1.02rem]">
              {["Dépannage aux horaires d'ouverture", "Visite et devis rapides", "Tous travaux d'électricité"].map((t) => (
                <li key={t} className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-signal-deep" />
                  {t}
                </li>
              ))}
            </ul>
            <ul className="mt-10 grid grid-cols-2 border-t border-line sm:grid-cols-3">
              {near.map((c) => (
                <li key={c.slug} className="border-b border-line">
                  <Link href={`/${c.slug}/`} className="group flex items-center justify-between gap-2 py-3 pr-3 hover:text-ink">
                    <span className="font-medium group-hover:underline">{c.name}</span>
                    <span className="font-mono text-xs text-subtle">{c.postalCode}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-ink p-8 text-white sm:p-12">
            <p className="label text-signal">Secteur 2</p>
            <h2 className="h-section mt-4 text-3xl sm:text-4xl">Occitanie et Béarn</h2>
            <ul className="mt-6 space-y-2.5 text-[1.02rem] text-white/80">
              {["Chantiers planifiés sur journées complètes", "Rénovation, tableau, mise aux normes, bornes", "Visite technique et devis gratuits"].map((t) => (
                <li key={t} className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-signal" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-10 leading-relaxed text-white/60">
              Le dépannage rapide n&apos;est pas assuré dans ce secteur : nous préférons vous le dire plutôt que de promettre un délai que nous ne pourrions pas tenir.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-20 sm:py-28">
        <div className="container-site">
          <Eyebrow>Par département</Eyebrow>
          <h2 className="h-section mt-4 text-3xl sm:text-[2.75rem]">Toutes nos communes d&apos;intervention</h2>
          <div className="mt-14 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {DEPARTMENTS.map((d) => {
              const cities = CITIES.filter((c) => c.dept === d.code);
              if (!cities.length) return null;
              return (
                <div key={d.code}>
                  <h3 className="flex items-baseline gap-3 border-b-2 border-ink pb-3 text-lg font-semibold">
                    <span className="font-mono text-sm text-subtle">{d.code}</span>
                    {d.name}
                  </h3>
                  <ul className="mt-2">
                    {cities.map((c) => (
                      <li key={c.slug}>
                        <Link href={`/${c.slug}/`} className="group flex items-center justify-between border-b border-line py-2.5">
                          <span className="group-hover:underline">Électricien {c.prep}</span>
                          <ArrowRight className="size-3.5 text-subtle group-hover:text-ink" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <p className="mt-16 max-w-2xl leading-relaxed text-muted">
            Votre commune n&apos;apparaît pas ? Nous intervenons aussi dans les communes voisines de celles listées. Appelez-nous ou envoyez une demande : nous vous dirons rapidement si c&apos;est possible.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
