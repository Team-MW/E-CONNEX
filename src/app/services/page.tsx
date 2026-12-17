import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { blurProps } from "@/content/blur";
import Link from "next/link";
import { SERVICES } from "@/content/services";
import { CtaBand, MethodRail } from "@/components/sections";
import { ArrowRight, PageHeader } from "@/components/ui";
import { SchemaBorne } from "@/components/SchemaBorne";

export const metadata: Metadata = pageMeta({
  title: "Services d’électricité générale à Toulouse | E-CONNEX",
  description:
    "Mes 9 types de travaux à Toulouse : rénovation, mise aux normes, tableau, dépannage, borne de recharge, éclairage LED, domotique, VMC et Consuel.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Services", href: "/services/" }]}
        title="Électricité générale, en maison, en appartement et en local pro"
        intro="Les neuf types de travaux que je fais, du dépannage à la rénovation complète. Chaque page explique comment ça se passe chez vous."
      />

      <section className="py-20 sm:py-28">
        <ul className="container-site grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <Link href={`/${s.slug}/`} className="group flex h-full flex-col">
                <div className="relative aspect-[4/3] overflow-hidden border border-line bg-surface">
                  {s.image ? (
                    <Image src={s.image} alt={s.imageAlt ?? ""} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" {...blurProps(s.image)} />
                  ) : s.visual === "borne" ? (
                    <div className="grid h-full place-items-center bg-paper p-6">
                      <SchemaBorne className="w-full text-ink" />
                    </div>
                  ) : (
                    <dl className="flex h-full flex-col justify-center bg-surface px-6">
                      {s.facts.slice(0, 4).map(([k, val]) => (
                        <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-line py-2.5 last:border-b-0">
                          <dt className="text-[0.9rem] text-muted">{k}</dt>
                          <dd className="text-[0.9rem] font-medium">{val}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
                <h2 className="t-h3 mt-5 group-hover:underline decoration-2 underline-offset-4">{s.name}</h2>
                <p className="t-body mt-2 flex-1">{s.summary}</p>
                <span className="mt-4 inline-flex items-center gap-2 font-semibold">
                  Voir le détail
                  <ArrowRight />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line bg-surface py-20 sm:py-28">
        <div className="container-site">
          <h2 className="t-h2">Comment se passe un chantier</h2>
          <div className="mt-14">
            <MethodRail />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
