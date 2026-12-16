import type { Metadata } from "next";
import Link from "next/link";
import { CITIES, DEPARTMENTS } from "@/content/cities";
import { CtaBand } from "@/components/sections";
import { InlineLinks, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Zones d'intervention – Électricien Toulouse, Occitanie, Béarn | E-CONNEX",
  description:
    "E-CONNEX intervient à Toulouse et dans le nord de l'agglomération (dépannage) et en Occitanie jusqu'à Pau (chantiers planifiés) : Haute-Garonne, Tarn-et-Garonne, Tarn, Gers, Ariège, Aude, Hautes-Pyrénées.",
  alternates: { canonical: "/zones-intervention/" },
};

export default function ZonesPage() {
  const near = CITIES.filter((c) => c.tier === "proche");
  const far = CITIES.filter((c) => c.tier === "region");

  return (
    <>
      <PageHeader
        crumbs={[{ name: "Zones d'intervention", href: "/zones-intervention/" }]}
        title="Où j'interviens"
        intro="Je suis installé à Gratentour, au nord de Toulouse. Il y a deux secteurs : celui où je peux venir dépanner, et celui où je viens pour des chantiers préparés."
      />

      <section className="py-20 sm:py-28">
        <div className="container-site grid gap-16 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 className="t-h2">Toulouse et nord de l&apos;agglomération</h2>
            <p className="t-body mt-4 max-w-xl">
              Dépannage aux heures d&apos;ouverture, visite et devis dans la semaine, et tous les travaux d&apos;électricité.
            </p>
            <ul className="mt-10 grid grid-cols-2 border-t border-ink sm:grid-cols-3">
              {near.map((c) => (
                <li key={c.slug} className="border-b border-line">
                  <Link href={`/${c.slug}/`} className="group flex items-baseline justify-between gap-2 py-3 pr-3">
                    <span className="font-medium group-hover:underline">{c.name}</span>
                    <span className="label text-subtle">{c.postalCode}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="t-h2">Occitanie, jusqu&apos;au Béarn</h2>
            <p className="t-body mt-4 max-w-xl">
              Rénovation, tableau, mise aux normes, bornes : je passe faire une visite, j&apos;envoie le devis, puis je viens sur des journées complètes.
            </p>
            <p className="mt-6 border-l-[3px] border-ink bg-white px-5 py-4 font-semibold">
              Ici, je ne fais pas de dépannage rapide : je ne pourrais pas tenir le délai.
            </p>
            <dl className="mt-10">
              {DEPARTMENTS.map((d) => {
                const list = far.filter((c) => c.dept === d.code);
                if (!list.length) return null;
                return (
                  <div key={d.code} className="grid gap-1 border-t border-line py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
                    <dt className="flex items-baseline gap-2 font-semibold">
                      <span className="label text-muted">{d.code}</span>
                      {d.name}
                    </dt>
                    <dd>
                      <InlineLinks links={list.map((c) => ({ href: `/${c.slug}/`, label: c.name }))} />
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-16">
        <div className="container-site max-w-3xl">
          <h2 className="t-h3">Votre commune n&apos;est pas dans la liste ?</h2>
          <p className="t-body mt-3">
            Je travaille aussi dans les communes voisines de celles-ci. Appelez-moi ou envoyez une demande : je vous dis tout de suite si c&apos;est possible.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
