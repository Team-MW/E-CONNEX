import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { faqSchema } from "@/lib/schema";
import { HOME_FAQ } from "@/content/faq";
import { CITIES, DEPARTMENTS } from "@/content/cities";
import { BEFORE_AFTER, PHOTOS } from "@/content/realisations";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { QuoteForm } from "@/components/QuoteForm";
import { Commitments, ContactCard, FaqList, MethodSteps, ServiceRows } from "@/components/sections";
import { ArrowRight, CallButton, Check, Eyebrow, JsonLd, QuoteButton, SectionHeading } from "@/components/ui";

const TRUST = ["Devis gratuit et détaillé", "Garantie décennale", "Norme NF C 15-100", "Attestation Consuel"];

const AUDIENCES = [
  {
    title: "Particuliers",
    text: "Maisons et appartements : rénovation, tableau, mise en sécurité avant vente ou location, éclairage, borne de recharge au garage.",
    href: "/renovation-electrique-toulouse/",
    cta: "Rénovation électrique",
  },
  {
    title: "Professionnels",
    text: "Boutiques, bureaux, cabinets, locaux d'activité : éclairage de vente, circuits dédiés, mise en conformité, bornes pour la flotte.",
    href: "/eclairage-led-toulouse/",
    cta: "Éclairage et commerces",
  },
  {
    title: "Copropriétés",
    text: "Parties communes, éclairage des circulations, locaux techniques et bornes de recharge en parking, en lien avec le syndic.",
    href: "/borne-recharge-toulouse/",
    cta: "Bornes en copropriété",
  },
];

export default function HomePage() {
  const nearCities = CITIES.filter((c) => c.tier === "proche");
  const regionCities = CITIES.filter((c) => c.tier === "region");

  return (
    <>
      <JsonLd data={faqSchema(HOME_FAQ)} />

      {/* ——— Hero ——— */}
      <section className="relative overflow-hidden border-b border-line bg-white">
        <div className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden="true" />
        <div className="container-site relative grid gap-12 pt-12 pb-16 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:pt-20 lg:pb-24">
          <div className="lg:col-span-7 lg:pr-6">
            <Eyebrow>Électricien à Toulouse · Occitanie</Eyebrow>
            <h1 className="h-display mt-7 text-[3.1rem] sm:text-7xl xl:text-[5.6rem] text-balance">
              Votre électricité, entre de bonnes mains.
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl text-pretty">
              Installation neuve, rénovation, mise aux normes, tableau, dépannage et bornes de recharge. Pour les particuliers, les professionnels et les copropriétés de Toulouse et de la région.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <QuoteButton variant="signal" />
              <CallButton variant="outline" label={`Appeler le ${SITE.phone}`} />
            </div>
            <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-line pt-6 sm:grid-cols-4">
              {TRUST.map((t) => (
                <li key={t} className="flex items-start gap-2 text-sm font-medium text-steel">
                  <Check className="mt-0.5 size-4 shrink-0 text-signal-deep" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <figure className="relative aspect-[4/5] overflow-hidden bg-graphite sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src="/images/realisations/facade-eclairage-nuit.webp"
                alt="Maison neuve éclairée de nuit par des spots en sous-face de toit, réalisation E-CONNEX"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[60%_center]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 grid grid-cols-[auto_1fr] gap-x-4 bg-ink/90 p-4 font-mono text-[0.7rem] uppercase tracking-[0.06em] text-white/70 backdrop-blur-sm">
                <span className="text-signal">Réal.</span>
                <span>Maison neuve · éclairage extérieur · Haute-Garonne</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ——— Repères ——— */}
      <section className="border-b border-line bg-paper">
        <dl className="container-site grid grid-cols-2 lg:grid-cols-4">
          {[
            ["Depuis 2016", "dans le métier d'électricien"],
            ["Octobre 2021", "création d'E-CONNEX à Toulouse"],
            [`${DEPARTMENTS.length} départements`, "de la Haute-Garonne au Béarn"],
            ["0 € le devis", "visite et chiffrage gratuits"],
          ].map(([k, v], i) => (
            <div key={k} className={`py-8 sm:py-10 ${i % 2 ? "pl-6 sm:pl-8" : "pr-6"} ${i > 0 ? "lg:border-l lg:border-line lg:pl-8" : ""} ${i % 2 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""}`}>
              <dt className="text-2xl font-bold tracking-[-0.02em] sm:text-3xl">{k}</dt>
              <dd className="mt-1 text-sm text-muted">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ——— Services ——— */}
      <section id="services" className="py-20 sm:py-28">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Services"
              title="Électricité générale, du tableau à la dernière prise."
              intro="Bâtiment, domestique et tertiaire. Chaque prestation est réalisée selon la norme NF C 15-100, testée et expliquée avant notre départ."
            />
            <Link href="/services/" className="link-underline shrink-0 font-semibold">
              Tous les services
            </Link>
          </div>
          <div className="mt-14">
            <ServiceRows />
          </div>
        </div>
      </section>

      {/* ——— Réalisations ——— */}
      <section className="bg-ink py-20 text-white sm:py-28">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              dark
              eyebrow="Réalisations"
              title="Le travail se juge à ce qu'on voit… et à ce qu'on ne voit pas."
              intro="Éclairages soignés côté pièce, tableaux repérés et câblages rangés côté technique. Quelques chantiers récents."
            />
            <Link href="/realisations/" className="link-underline shrink-0 font-semibold text-white">
              Voir toutes les réalisations
            </Link>
          </div>

          <div className="mt-14 grid gap-4 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-4 lg:col-span-8">
              {[PHOTOS[0], PHOTOS[1], PHOTOS[3]].map((p, i) => (
                <figure key={p.src} className={`relative overflow-hidden bg-graphite ${i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[3/4]"}`}>
                  <Image src={p.src} alt={p.alt} fill sizes={i === 0 ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 30vw, 50vw"} className="object-cover" />
                  <figcaption className="label absolute bottom-0 left-0 bg-ink px-3 py-2 text-white/80">
                    {p.tag} · {p.title}
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="lg:col-span-4 [&_h3]:text-white [&_p]:text-white/60">
              <BeforeAfterSlider item={BEFORE_AFTER[0]} sizes="(min-width: 1024px) 30vw, 100vw" />
            </div>
          </div>
        </div>
      </section>

      {/* ——— Pour qui ——— */}
      <section className="py-20 sm:py-28">
        <div className="container-site">
          <SectionHeading eyebrow="Pour qui" title="Particuliers, professionnels et copropriétés." />
          <ul className="mt-14 grid gap-px border border-line bg-line lg:grid-cols-3">
            {AUDIENCES.map((a) => (
              <li key={a.title} className="flex flex-col bg-white p-8 sm:p-10">
                <h3 className="text-2xl font-semibold">{a.title}</h3>
                <p className="mt-4 flex-1 leading-relaxed text-muted">{a.text}</p>
                <Link href={a.href} className="mt-8 inline-flex items-center gap-2 font-semibold hover:gap-3 transition-[gap]">
                  {a.cta}
                  <ArrowRight />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ——— Borne de recharge ——— */}
      <section className="border-y border-line bg-white">
        <div className="container-site grid lg:grid-cols-2">
          <div className="relative min-h-[22rem] lg:min-h-full">
            <Image
              src="/images/realisations/tableau-electrique-gestion-energie.webp"
              alt="Tableau électrique avec module de gestion d'énergie, préparé pour une borne de recharge"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="py-16 lg:py-24 lg:pl-16">
            <Eyebrow>Borne de recharge · IRVE</Eyebrow>
            <h2 className="h-section mt-5 text-3xl sm:text-[2.75rem] text-balance">Rechargez chez vous, chaque nuit, en toute sécurité.</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Étude de l&apos;abonnement et du tableau, ligne dédiée, protections, wallbox adaptée et programmation en heures creuses. En maison, en copropriété (droit à la prise) et en entreprise.
            </p>
            <ul className="mt-8 space-y-3">
              {["Puissance adaptée à votre abonnement", "Délestage pour éviter de changer de contrat", "Dossier technique pour le syndic"].map((t) => (
                <li key={t} className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-signal-deep" />
                  {t}
                </li>
              ))}
            </ul>
            <Link href="/borne-recharge-toulouse/" className="btn-ink mt-10">
              Tout savoir sur nos bornes
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ——— Méthode & engagements ——— */}
      <section className="bg-graphite py-20 text-white sm:py-28">
        <div className="container-site">
          <SectionHeading dark eyebrow="Notre méthode" title="Quatre étapes, aucune surprise." />
          <div className="mt-14">
            <MethodSteps dark />
          </div>
          <div className="mt-20">
            <h2 className="label mb-6 text-white/45">Nos engagements</h2>
            <Commitments dark />
          </div>
        </div>
      </section>

      {/* ——— Zone d'intervention ——— */}
      <section className="py-20 sm:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Zone d'intervention"
              title="De Toulouse au Béarn."
              intro="Basés à Gratentour, au nord de Toulouse. Dépannage à Toulouse et dans le nord de l'agglomération ; chantiers planifiés partout en Occitanie et jusqu'à Pau."
            />
            <ul className="mt-10 grid grid-cols-2 gap-x-6 border-t border-line">
              {DEPARTMENTS.map((d) => (
                <li key={d.code} className="flex items-baseline gap-3 border-b border-line py-3 text-[0.95rem]">
                  <span className="font-mono text-xs text-subtle">{d.code}</span>
                  {d.name}
                </li>
              ))}
            </ul>
            <Link href="/zones-intervention/" className="btn-outline mt-10">
              Toutes les zones
              <ArrowRight />
            </Link>
          </div>
          <div className="lg:col-span-7">
            <h3 className="label text-subtle">Toulouse et nord de l&apos;agglomération</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {nearCities.map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}/`} className="inline-block border border-line bg-white px-3.5 py-2 text-[0.95rem] hover:border-ink">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="label mt-10 text-subtle">Occitanie et Béarn</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {regionCities.map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}/`} className="inline-block border border-line bg-white px-3.5 py-2 text-[0.95rem] hover:border-ink">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ——— FAQ ——— */}
      <section className="border-t border-line bg-white py-20 sm:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title="Questions fréquentes." />
            <Link href="/faq/" className="link-underline mt-8 inline-block font-semibold">
              Toutes les questions
            </Link>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={HOME_FAQ} />
          </div>
        </div>
      </section>

      {/* ——— Contact ——— */}
      <section id="contact" className="border-t border-line py-20 sm:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Demande de devis" title="Un projet, une panne, une question ?" intro="Décrivez votre besoin en quelques mots : nous vous rappelons rapidement. Le devis est gratuit et sans engagement." />
            <div className="mt-10">
              <QuoteForm />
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
