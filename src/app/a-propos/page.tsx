import type { Metadata } from "next";
import Image from "next/image";
import { Commitments, CtaBand, MethodSteps } from "@/components/sections";
import { Eyebrow, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "L'entreprise E-CONNEX – Électricien à Toulouse depuis 2021",
  description:
    "E-CONNEX, entreprise d'électricité générale créée en 2021 à Toulouse, avec une expérience du métier depuis 2016. Notre parcours, notre méthode et nos engagements.",
  alternates: { canonical: "/a-propos/" },
};

const TIMELINE = [
  { year: "2016", title: "Les débuts dans l'électricité", text: "Premières années sur chantier : logements neufs, rénovations, locaux professionnels. Le métier s'apprend sur le terrain." },
  { year: "2021", title: "Création d'E-CONNEX", text: "En octobre 2021, l'entreprise est créée à Toulouse, avec une idée simple : du travail soigné, des devis clairs, des clients qui comprennent leur installation." },
  { year: "Aujourd'hui", title: "Électricité générale et bornes", text: "Particuliers, professionnels et copropriétés, à Toulouse et dans toute la région, de la rénovation complète à la borne de recharge." },
];

const VALUES = [
  { title: "Travail soigné", text: "Un câblage rangé, un tableau repéré, des finitions propres. Ce qui ne se voit pas compte autant que ce qui se voit." },
  { title: "Conseils clairs", text: "On vous explique ce qui est dangereux, ce qui peut attendre, et pourquoi. Sans jargon et sans pression." },
  { title: "Devis transparents", text: "Chaque poste est détaillé. Le prix annoncé est le prix payé, sauf modification que vous avez validée." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "L'entreprise", href: "/a-propos/" }]}
        eyebrow="L'entreprise"
        title="Une entreprise d'électricité à taille humaine."
        intro="E-CONNEX est une entreprise d'électricité générale du bâtiment, domestique et tertiaire, basée à Gratentour, au nord de Toulouse. Vous parlez directement à la personne qui réalise vos travaux."
      />

      <section className="py-20 sm:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <figure className="relative aspect-[3/4] overflow-hidden bg-graphite">
              <Image src="/images/realisations/tableau-electrique-maison-neuve.webp" alt="Tableau électrique de maison neuve réalisé par E-CONNEX" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </figure>
          </div>
          <div className="lg:col-span-7">
            <Eyebrow>Parcours</Eyebrow>
            <h2 className="h-section mt-4 text-3xl sm:text-[2.75rem]">Dix ans de métier.</h2>
            <ol className="mt-12 border-l-2 border-ink">
              {TIMELINE.map((t) => (
                <li key={t.year} className="relative pb-12 pl-8 last:pb-0">
                  <span className="absolute -left-[7px] top-1.5 size-3 bg-signal ring-4 ring-paper" aria-hidden="true" />
                  <p className="font-mono text-sm text-subtle">{t.year}</p>
                  <h3 className="mt-2 text-2xl font-semibold">{t.title}</h3>
                  <p className="mt-3 max-w-xl leading-relaxed text-muted">{t.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-20 sm:py-28">
        <div className="container-site">
          <Eyebrow>Ce qui nous guide</Eyebrow>
          <ul className="mt-10 grid gap-12 lg:grid-cols-3">
            {VALUES.map((v) => (
              <li key={v.title}>
                <h2 className="h-section text-3xl sm:text-4xl">{v.title}.</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="methode" className="bg-graphite py-20 text-white sm:py-28">
        <div className="container-site">
          <Eyebrow className="text-white/50">Notre méthode</Eyebrow>
          <h2 className="h-section mt-4 text-3xl text-white sm:text-[2.75rem]">Quatre étapes, aucune surprise.</h2>
          <div className="mt-14">
            <MethodSteps dark />
          </div>
          <div className="mt-20">
            <h2 className="label mb-6 text-white/45">Nos engagements</h2>
            <Commitments dark />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
