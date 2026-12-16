import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PhotoFigure } from "@/components/sections";
import { ArrowRight, PageHeader } from "@/components/ui";
import { photo } from "@/content/realisations";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Qui suis-je – E-CONNEX, électricien à Toulouse depuis 2021",
  description:
    "E-CONNEX, entreprise individuelle d'électricité créée en 2021 à Gratentour, au nord de Toulouse, par un électricien dans le métier depuis 2016. Un seul interlocuteur, du devis à la mise en service.",
  alternates: { canonical: "/a-propos/" },
};

const TIMELINE = [
  { year: "2016", title: "Premiers chantiers", text: "Je commence le métier d'électricien, sur chantier." },
  {
    year: "2021",
    title: "Je me mets à mon compte",
    text: "En octobre 2021, je crée E-CONNEX, entreprise individuelle installée à Gratentour.",
  },
  {
    year: "Aujourd'hui",
    title: "Du dépannage aux chantiers complets",
    text: "Dépannage autour de Toulouse, et chantiers préparés jusqu'à Pau : rénovations, tableaux, bornes de recharge, éclairage.",
  },
];

const WAYS = [
  {
    title: "Un tableau qu'on peut lire",
    text: "Des étiquettes écrites à la main sur chaque disjoncteur, des fils regroupés par circuit, de la place libre pour ajouter un circuit plus tard.",
    image: { src: "/images/realisations/ab-fils-apres.webp", alt: "Fils regroupés par circuit et repérés avant fermeture de la cloison" },
  },
  {
    title: "Ce qui est urgent, et ce qui peut attendre",
    text: "Une prise sans terre dans une chambre peut attendre la rénovation. Un tableau à fusibles porcelaine avec des fils qui ont chauffé, non. Je vous le dis comme ça, et le devis sépare les deux.",
    image: { src: photo("tableau-electrique-gestion-energie").src, alt: photo("tableau-electrique-gestion-energie").alt },
  },
  {
    title: "Un prix qui ne bouge pas sans votre accord",
    text: "Si je découvre un problème en cours de chantier, je vous appelle et je vous explique. Rien ne change sur la facture sans votre accord écrit.",
  },
];

const PLATE: [string, React.ReactNode][] = [
  ["Raison sociale", "E-CONNEX"],
  ["Forme", "Entreprise individuelle"],
  ["Créée", "octobre 2021"],
  ["Dans le métier", `depuis ${SITE.experienceSince}`],
  ["Siège", `${SITE.address.street}, ${SITE.address.postalCode} ${SITE.address.city}`],
  [
    "SIRET",
    <>
      {SITE.siret}{" "}
      <a href={SITE.siretCheckUrl} target="_blank" rel="noopener noreferrer" className="link-underline">
        Vérifier ↗
      </a>
    </>,
  ],
  ["Assurance", "Décennale"],
  ["Horaires", "Lun–jeu 8h30–18h30 · ven 8h30–16h"],
];

export default function AboutPage() {
  const strip = ["boutique-eclairage", "maison-neuve-eclairage-exterieur", "salon-niches-eclairees"].map(photo);
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Qui suis-je", href: "/a-propos/" }]}
        title="Un seul interlocuteur, du devis à la mise en service"
        intro="E-CONNEX est une entreprise individuelle installée à Gratentour, au nord de Toulouse. Je viens voir, je chiffre et je fais les travaux : vous parlez à la même personne du premier appel jusqu'aux explications devant le tableau."
        aside={
          // À remplacer par un portrait du dirigeant quand il sera fourni.
          <PhotoFigure
            src={photo("tableau-electrique-repere").src}
            alt="Gros plan sur les étiquettes écrites à la main d'un tableau électrique"
            title="Repérage à la main, circuit par circuit"
            imgClassName="object-[45%_38%]"
            preload
          />
        }
      />

      <section className="py-20 sm:py-24">
        <div className="container-site">
          <dl className="grid gap-x-12 border-2 border-ink p-6 sm:grid-cols-2 sm:p-8">
            {PLATE.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-3 border-b sm:grid-cols-[9rem_1fr] sm:gap-4 border-line py-3 last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0">
                <dt className="label pt-0.5 text-muted">{k}</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-line bg-white py-20 sm:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <h2 className="t-h2 lg:col-span-4">Mon parcours</h2>
          <ol className="lg:col-span-8">
            {TIMELINE.map((t) => (
              <li key={t.year} className="grid gap-2 border-t border-line py-10 sm:grid-cols-[18rem_1fr] sm:gap-8">
                <p className="t-display !text-[3rem] text-ink/15 sm:!text-[3.5rem]">{t.year}</p>
                <div className="sm:pt-3">
                  <h3 className="t-h3">{t.title}</h3>
                  <p className="t-body mt-3 max-w-xl">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="container-site mt-6 grid gap-x-5 gap-y-8 sm:grid-cols-3">
          {strip.map((p) => (
            <PhotoFigure key={p.src} src={p.src} alt={p.alt} title={p.title} aspect="aspect-[4/3]" sizes="(min-width: 640px) 33vw, 100vw" />
          ))}
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-site">
          <h2 className="t-h2">Ma façon de travailler</h2>
          <div className="mt-14 space-y-16 sm:space-y-24">
            {WAYS.map((w, i) => (
              <article key={w.title} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                {w.image && (
                  <PhotoFigure
                    src={w.image.src}
                    alt={w.image.alt}
                    className={`lg:col-span-5 ${i % 2 ? "lg:order-2 lg:col-start-8" : ""}`}
                  />
                )}
                <div className={w.image ? `lg:col-span-6 ${i % 2 ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"}` : "max-w-3xl lg:col-span-8"}>
                  <h3 className="t-h2 !text-[2rem] sm:!text-[2.4rem]">{w.title}</h3>
                  <p className="t-lead mt-5">{w.text}</p>
                </div>
              </article>
            ))}
          </div>
          <Link href="/#methode" className="mt-16 inline-flex items-center gap-2 text-lg font-semibold hover:underline">
            Comment se passe un chantier
            <ArrowRight />
          </Link>
        </div>
      </section>

      <CtaBand title="On en parle au téléphone ?" />
    </>
  );
}
