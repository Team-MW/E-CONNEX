import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "@/content/services";
import { CtaBand, MethodSteps } from "@/components/sections";
import { ArrowRight, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Services d'électricité générale à Toulouse | E-CONNEX",
  description:
    "Installation neuve, rénovation électrique, mise aux normes NF C 15-100, tableau, dépannage, borne de recharge, éclairage, domotique, VMC et Consuel : tous les services d'E-CONNEX à Toulouse.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Services", href: "/services/" }]}
        eyebrow="Services"
        title="Électricité générale du bâtiment, domestique et tertiaire."
        intro="Neuf métiers, une même exigence : des installations conformes, testées, repérées et expliquées. Pour les particuliers, les professionnels et les copropriétés."
      />

      <section className="py-20 sm:py-28">
        <ul className="container-site grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <li key={s.slug} className="bg-white">
              <Link href={`/${s.slug}/`} className="group flex h-full flex-col">
                <div className="relative aspect-[16/10] overflow-hidden bg-graphite">
                  <Image src={s.image} alt={s.imageAlt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  <span className="label absolute left-0 top-0 bg-ink px-3 py-2 text-signal">{s.code}</span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h2 className="text-2xl font-semibold tracking-[-0.01em]">{s.name}</h2>
                  <p className="mt-3 flex-1 leading-relaxed text-muted">{s.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold transition-[gap] group-hover:gap-3">
                    En savoir plus
                    <ArrowRight />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line bg-white py-20 sm:py-28">
        <div className="container-site">
          <h2 className="h-section max-w-2xl text-3xl sm:text-[2.75rem]">Comment nous travaillons</h2>
          <div className="mt-14">
            <MethodSteps />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
