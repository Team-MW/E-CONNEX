import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { blurProps } from "@/content/blur";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { faqSchema } from "@/lib/schema";
import { HOME_FAQ } from "@/content/faq";
import { CITIES, DEPARTMENTS } from "@/content/cities";
import { BEFORE_AFTER, photo } from "@/content/realisations";
import { BeforeAfterGallery } from "@/components/BeforeAfterGallery";
import { JotformDevis } from "@/components/JotformDevis";
import { SchemaBorne } from "@/components/SchemaBorne";
import { TableauAnnote } from "@/components/TableauAnnote";
import { MaisonLumiere } from "@/components/MaisonLumiere";
import { ContactCard, FaqList, MethodRail, RatingPlate, ServiceRows } from "@/components/sections";
import { ArrowRight, InlineLinks, JsonLd, PhoneIcon } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "Électricien à Toulouse – E-CONNEX, installé à Gratentour",
  description:
    "Électricien à Toulouse depuis 2016 : rénovation, tableau, mise aux normes, dépannage, éclairage et bornes de recharge. Devis gratuit. Tél. 07 60 78 14 16.",
  path: "/",
});

const AUDIENCES = [
  {
    title: "Particuliers",
    text: "Un tableau à fusibles dans une maison des années 70, un diagnostic de vente plein d’anomalies, une voiture électrique qui arrive au garage.",
    href: "/renovation-electrique-toulouse/",
    cta: "Rénovation électrique",
  },
  {
    title: "Professionnels",
    text: "Boutiques, bureaux, cabinets : éclairage de vente, circuits pour le matériel, mise en conformité du local.",
    href: "/eclairage-led-toulouse/",
    cta: "Éclairage et commerces",
  },
  {
    title: "Copropriétés",
    text: "Éclairage des circulations et des parkings, locaux techniques, bornes sur les places. Je prépare le dossier technique pour le syndic.",
    href: "/borne-recharge-toulouse/",
    cta: "Bornes en copropriété",
  },
];

const LUMIERE = [
  { file: "salon-niches-eclairees", title: "Mur TV et niches éclairées", cls: "col-span-2 aspect-[4/3] lg:col-span-6 lg:aspect-auto" },
  { file: "boutique-eclairage", title: "Boutique : spots, rubans LED, étagères", cls: "aspect-[3/4] lg:col-span-3 lg:aspect-auto" },
  { file: "couloir-balisage-led", title: "Couloir : balisage encastré en bas de mur", cls: "aspect-[3/4] lg:col-span-3 lg:aspect-auto" },
];

export default function HomePage() {
  const near = CITIES.filter((c) => c.tier === "proche");
  const far = CITIES.filter((c) => c.tier === "region");

  return (
    <>
      <JsonLd data={faqSchema(HOME_FAQ)} />

      {/* 1 ——— Hero */}
      <section className="relative isolate overflow-hidden bg-night text-white">
        <Image
          src="/images/realisations/maison-neuve-eclairage-exterieur.webp"
          alt="Maison neuve éclairée de nuit par des spots en sous-face de toit, chantier E-CONNEX"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="-z-20 object-cover object-[62%_22%] lg:object-[80%_24%]"
          {...blurProps("/images/realisations/maison-neuve-eclairage-exterieur.webp")}
        />
        {/* Voile : texte lisible à gauche (desktop) ou en bas (mobile), maison visible à droite / en haut */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#1a211f_0%,rgba(26,33,31,0.92)_50%,rgba(26,33,31,0.4)_80%,rgba(26,33,31,0.15)_100%)] lg:bg-[linear-gradient(90deg,#1a211f_0%,rgba(26,33,31,0.9)_30%,rgba(26,33,31,0.55)_52%,rgba(26,33,31,0)_78%)]"
        />

        <div className="container-site flex min-h-[min(calc(100svh-8.5rem),46rem)] flex-col justify-end pb-12 pt-48 sm:pb-16 lg:min-h-[min(calc(100svh-4.5rem),50rem)] lg:justify-center lg:py-24">
          <div className="max-w-[40rem]">
            <p className="label flex items-center gap-3 text-white/70">
              <span aria-hidden="true" className="inline-block h-3 w-2 bg-signal ring-1 ring-white/70" />
              Électricité générale du bâtiment
            </p>
            <h1 className="mt-5 lg:mt-6">
              <span className="t-display block">Électricien à Toulouse</span>
              <span className="mt-4 block text-balance text-[clamp(1.3rem,1.05rem+0.8vw,1.8rem)] font-medium leading-tight tracking-[-0.01em] text-white/85">
                installé à Gratentour, au nord de la ville
              </span>
            </h1>
            <p className="mt-6 max-w-[33rem] text-[1.05rem] leading-relaxed text-white/70 sm:text-[1.12rem]">
              Rénovation, tableau, mise aux normes, dépannage, éclairage et bornes de recharge. Électricien depuis 2016, à mon compte depuis 2021.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact/" className="btn-signal sm:px-7">
                Demander un devis gratuit
                <ArrowRight />
              </Link>
              <a href={SITE.phoneHref} className="btn-outline-light border-white/40 bg-night/30 backdrop-blur-sm sm:px-7" aria-label={`Appeler le ${SITE.phone}`}>
                <PhoneIcon />
                {SITE.phone}
              </a>
            </div>
            <p className="mt-5 text-[0.9rem] leading-relaxed text-white/55">
              Dépannage à Toulouse et au nord de l’agglomération ·{" "}
              <span className="whitespace-nowrap">lun–jeu 8h30–18h30</span>, <span className="whitespace-nowrap">ven 8h30–16h</span>
            </p>
          </div>
        </div>

        <p className="label absolute bottom-0 right-0 hidden bg-night/70 px-3 py-2 text-white/70 backdrop-blur-sm lg:block">
          Chantier E-CONNEX · maison neuve, spots en sous-face de toit
        </p>
      </section>

      <div className="border-b border-line bg-surface">
        <div className="container-site !px-0 sm:!px-8">
          <div className="border-x border-line">
            <RatingPlate />
          </div>
        </div>
      </div>

      {/* 2 ——— Avant / après */}
      <section id="avant-apres" aria-labelledby="aa-titre" className="bg-night py-24 text-white lg:py-36">
        <div className="container-site">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 id="aa-titre" className="t-loud lg:col-span-7">
              Avant / après
            </h2>
            <p className="t-lead !text-white/80 lg:col-span-5">
              Même endroit, même angle, avant et après mon passage. Faites glisser la photo pour comparer.
            </p>
          </div>
          <div className="mt-14 lg:mt-20">
            <BeforeAfterGallery items={BEFORE_AFTER} dark collapseOnMobile />
          </div>
          <div className="mt-16 flex justify-end border-t border-line-dark pt-6">
            <Link href="/realisations/" className="link-underline font-semibold">
              Toutes les photos de chantier
            </Link>
          </div>
        </div>
      </section>

      {/* 3 ——— Services + Pour qui */}
      <section id="services" className="bg-paper">
        <div className="container-site grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="self-start lg:sticky lg:top-28 lg:col-span-4">
            <h2 className="t-h2">Les travaux que je fais</h2>
            <p className="t-body mt-4">
              Maisons, appartements, boutiques, parties communes. Avant de partir, j’essaie chaque circuit et je vous montre le tableau : quel disjoncteur coupe quoi, comment le réarmer.
            </p>
            <Link href="/services/" className="link-underline mt-6 inline-block font-semibold">
              Tous les services
            </Link>
          </div>
          <div className="lg:col-span-8">
            <ServiceRows />
            <ul className="mt-16 grid gap-8 sm:grid-cols-3">
              {AUDIENCES.map((a) => (
                <li key={a.title} className="flex flex-col border-t-2 border-ink pt-5">
                  <h3 className="t-h3">{a.title}</h3>
                  <p className="t-body mt-2 flex-1 !text-[0.98rem]">{a.text}</p>
                  <Link href={a.href} className="mt-5 inline-flex items-center gap-2 font-semibold transition-[gap] hover:gap-3">
                    {a.cta}
                    <ArrowRight />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4 ——— Maison éclairée (interactif) */}
      <section aria-labelledby="lumiere-titre" className="bg-night py-20 text-white lg:py-28">
        <div className="container-site">
          <MaisonLumiere />
        </div>
      </section>

      {/* 4 bis ——— Un tableau qu'on sait lire */}
      <section className="border-t border-line bg-surface py-20 lg:py-28">
        <div className="container-site">
          <TableauAnnote />
        </div>
      </section>

      {/* 5 ——— Côté lumière */}
      <section className="bg-surface pb-20 lg:pb-28">
        <div className="container-site flex items-end justify-between gap-6 border-t border-line pt-16">
          <h2 className="t-h2">Côté lumière</h2>
          <Link href="/realisations/" className="link-underline hidden font-semibold sm:inline">
            Toutes les photos de chantier
          </Link>
        </div>
        <div className="mx-auto mt-8 grid max-w-[100rem] grid-cols-2 gap-px lg:h-[clamp(24rem,40vw,38rem)] lg:grid-cols-12">
          {LUMIERE.map((l) => {
            const p = photo(l.file);
            return (
              <div key={l.file} className={`relative overflow-hidden bg-graphite ${l.cls}`}>
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" {...blurProps(p.src)} />
              </div>
            );
          })}
        </div>
        <ol className="container-site mt-4 grid gap-3 sm:grid-cols-3">
          {LUMIERE.map((l, i) => (
            <li key={l.file} className="flex items-baseline gap-3 text-[0.95rem]">
              <span className="label text-muted">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-medium">{l.title}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* 6 ——— Borne de recharge */}
      <section className="border-t border-line bg-paper">
        <div className="container-site grid gap-12 py-16 lg:grid-cols-12 lg:items-center lg:py-20">
          <div className="lg:col-span-5">
            <h2 className="t-h2">Borne de recharge : je commence par le tableau</h2>
            <p className="t-body mt-5">
              Avant de choisir la borne, je regarde la puissance de votre abonnement, la place libre au tableau et la distance jusqu’au garage. Ensuite : ligne dédiée, protections, pose, et réglage de la charge en heures creuses avec vous.
            </p>
            <ul className="dash-list mt-6 space-y-2.5">
              <li>Puissance adaptée à votre abonnement</li>
              <li>Délestage si l’abonnement est juste, pour éviter d’en changer</li>
              <li>Dossier technique pour le syndic en copropriété</li>
            </ul>
            <Link href="/borne-recharge-toulouse/" className="btn-outline mt-8">
              Installer une borne de recharge
              <ArrowRight />
            </Link>
          </div>
          <figure className="border border-line bg-surface p-6 sm:p-10 lg:col-span-7 lg:col-start-6">
            <SchemaBorne className="w-full text-ink" legend />
          </figure>
        </div>
      </section>

      {/* 7 ——— Comment se passe un chantier */}
      <section id="methode" className="scroll-mt-20 border-t border-line bg-surface py-20 lg:py-28">
        <div className="container-site">
          <h2 className="t-h2">Comment se passe un chantier</h2>
          <MethodRail />
        </div>
      </section>

      {/* 8 ——— Où j'interviens */}
      <section className="border-t border-line bg-paper">
        <div className="container-site grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-4">
            <h2 className="t-h2">Où j’interviens</h2>
            <p className="t-body mt-4">
              Je suis installé à Gratentour, au nord de Toulouse. Je dépanne à Toulouse et dans les communes du nord de l’agglomération. Plus loin, jusqu’à Pau, je viens pour des chantiers préparés à l’avance : visite, devis, puis des journées complètes sur place.
            </p>
            <Link href="/zones-intervention/" className="btn-outline mt-8">
              Toutes les zones
            </Link>
          </div>
          <div className="lg:col-span-8">
            <h3 className="t-h3">Dépannage et travaux</h3>
            <p className="text-muted">Toulouse et nord de l’agglomération</p>
            <ul className="mt-4 columns-2 gap-8 sm:columns-3">
              {near.map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}/`} className="block py-1.5 hover:underline">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="t-h3 mt-12">Chantiers planifiés</h3>
            <p className="text-muted">Occitanie, jusqu’à Pau</p>
            <dl className="mt-4 grid gap-x-8 sm:grid-cols-2">
              {DEPARTMENTS.map((d) => {
                const list = far.filter((c) => c.dept === d.code);
                if (!list.length) return null;
                return (
                  <div key={d.code} className="border-t border-line py-3">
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

      {/* 9 ——— FAQ */}
      <section className="border-t border-line bg-surface">
        <div className="container-site grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="self-start lg:sticky lg:top-28 lg:col-span-4">
            <h2 className="t-h2">Questions fréquentes</h2>
            <p className="mt-8 font-semibold">Une autre question ?</p>
            <a href={SITE.phoneHref} className="mt-1 block text-3xl font-semibold tabular-nums hover:text-muted">
              {SITE.phone}
            </a>
            <p className="label mt-2 text-muted">Lun–jeu 8h30–18h30 · Ven 8h30–16h</p>
            <Link href="/faq/" className="link-underline mt-8 inline-block font-semibold">
              Toutes les questions
            </Link>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={HOME_FAQ} openFirst />
          </div>
        </div>
      </section>

      {/* 10 ——— Contact */}
      <section id="contact" className="scroll-mt-20 border-t border-line bg-paper">
        <div className="container-site grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7">
            <h2 className="t-h2">Dites-moi ce qu’il y a à faire</h2>
            <p className="t-body mt-4 max-w-2xl">
              Quelques lignes suffisent : l’année du logement, ce qui ne va pas, ce que vous voulez ajouter. Je vous rappelle pour en parler, et le devis est gratuit. Une photo de votre tableau envoyée à{" "}
              <a href={`mailto:${SITE.email}`} className="link-underline text-ink">
                {SITE.email}
              </a>{" "}
              m’aide à préparer la visite.
            </p>
            <div className="mt-10 border border-line bg-surface p-6 sm:p-10">
              <JotformDevis />
            </div>
          </div>
          <div className="lg:col-span-5">
            <ContactCard />
          </div>
        </div>
      </section>
    </>
  );
}

