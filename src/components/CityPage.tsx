import Image from "next/image";
import Link from "next/link";
import { CITIES, cityByName, getDepartment, type City } from "@/content/cities";
import { getService } from "@/content/services";
import { PHOTOS } from "@/content/realisations";
import type { Faq } from "@/content/services";
import { SITE } from "@/lib/site";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { QuoteForm } from "./QuoteForm";
import { Commitments, FaqList, ServiceRows } from "./sections";
import { ArrowRight, Breadcrumbs, CallButton, Check, Eyebrow, JsonLd, QuoteButton } from "./ui";

function cityFaqs(city: City): Faq[] {
  const generic: Faq[] =
    city.tier === "proche"
      ? [
          {
            q: `Faites-vous du dépannage électrique ${city.prep} ?`,
            a: `Oui. ${city.name} fait partie de notre secteur de dépannage, du lundi au jeudi de 8h30 à 18h30 et le vendredi de 8h30 à 16h00. Le coût du déplacement et du diagnostic est annoncé avant l'intervention.`,
          },
          {
            q: `Le devis est-il gratuit ${city.prep} ?`,
            a: `Oui, la visite et le devis sont gratuits et sans engagement ${city.prep} comme partout dans notre zone. Chaque poste est détaillé ligne par ligne.`,
          },
        ]
      : [
          {
            q: `Intervenez-vous vraiment ${city.prep} depuis Toulouse ?`,
            a: `Oui, pour des chantiers planifiés : rénovation, remplacement de tableau, mise aux normes, borne de recharge. Nous fixons une visite technique, puis les travaux sont organisés sur des journées complètes pour limiter les déplacements.`,
          },
          {
            q: `Assurez-vous le dépannage ${city.prep} ?`,
            a: `Le dépannage rapide est réservé à Toulouse et au nord de l'agglomération. ${city.prep.charAt(0).toUpperCase() + city.prep.slice(1)}, nous intervenons sur rendez-vous ; appelez-nous pour voir ce qui est possible selon notre planning.`,
          },
          {
            q: `Les frais de déplacement sont-ils facturés ?`,
            a: `La visite et le devis restent gratuits. Si des frais de déplacement s'appliquent aux travaux, ils figurent clairement sur le devis, sans surprise.`,
          },
        ];
  return city.faq ? [city.faq, ...generic] : generic;
}

export function CityPage({ city }: { city: City }) {
  const dept = getDepartment(city.dept);
  const services = city.focus.map((s) => getService(s)!);
  const faqs = cityFaqs(city);
  const index = CITIES.indexOf(city);
  const photos = [PHOTOS[index % PHOTOS.length], PHOTOS[(index + 4) % PHOTOS.length], PHOTOS[(index + 7) % PHOTOS.length]];
  const sameDept = CITIES.filter((c) => c.dept === city.dept && c.slug !== city.slug).slice(0, 8);

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: `Électricien ${city.prep}`,
            description: `Électricité générale ${city.prep} (${city.postalCode}) : ${services.map((s) => s.shortName.toLowerCase()).join(", ")}.`,
            url: `/${city.slug}/`,
            area: city.name,
          }),
          faqSchema(faqs),
        ]}
      />

      <header className="border-b border-line bg-white">
        <div className="container-site grid gap-12 pt-8 pb-14 lg:grid-cols-12 lg:pb-20">
          <div className="lg:col-span-7">
            <Breadcrumbs crumbs={[{ name: "Zones d'intervention", href: "/zones-intervention/" }, { name: city.name, href: `/${city.slug}/` }]} />
            <Eyebrow className="mt-12 sm:mt-16">
              {dept.name} ({dept.code}) · {city.postalCode}
            </Eyebrow>
            <h1 className="h-display mt-6 text-[2.7rem] sm:text-6xl lg:text-[4.6rem] text-balance">Électricien {city.prep}</h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted text-pretty">{city.lead}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <QuoteButton variant="signal" />
              <CallButton variant="outline" />
            </div>
          </div>
          <aside className="lg:col-span-5 lg:pt-24">
            <dl className="border border-line">
              {[
                ["Dépannage", city.tier === "proche" ? "Oui, aux heures d'ouverture" : "Sur rendez-vous selon planning"],
                ["Chantiers", "Rénovation, tableau, normes, bornes"],
                ["Devis", "Gratuit, détaillé ligne par ligne"],
                ["Garantie", "Décennale"],
                ["Horaires", "Lun–jeu 8h30–18h30 · Ven 8h30–16h"],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-line px-5 py-4 last:border-b-0">
                  <dt className="label pt-0.5 text-subtle">{k}</dt>
                  <dd className="text-[0.95rem] font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </header>

      {/* Contexte local */}
      <section className="py-20 sm:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Contexte local</Eyebrow>
            <h2 className="h-section mt-4 text-3xl sm:text-4xl text-balance">L&apos;électricité des logements {city.prep.replace(/^à /, "de ").replace(/^au /, "du ")}</h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-[1.1rem] leading-relaxed text-steel">{city.local}</p>
            {city.areas && (
              <>
                <h3 className="label mt-10 text-subtle">Quartiers desservis</h3>
                <p className="mt-3 leading-relaxed text-muted">{city.areas.join(" · ")}</p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="border-t border-line bg-white py-20 sm:py-28">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <Eyebrow>Prestations</Eyebrow>
              <h2 className="h-section mt-4 text-3xl sm:text-4xl">Nos services {city.prep}</h2>
            </div>
            <Link href="/services/" className="link-underline font-semibold">
              Tous les services
            </Link>
          </div>
          <div className="mt-12">
            <ServiceRows services={services} citySuffix={city.prep} />
          </div>
        </div>
      </section>

      {/* Organisation */}
      <section className="bg-ink py-20 text-white sm:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow className="text-white/50">Organisation</Eyebrow>
            <h2 className="h-section mt-4 text-3xl text-white sm:text-4xl text-balance">
              {city.tier === "proche" ? "Proches, donc disponibles." : "Des chantiers organisés pour venir de loin."}
            </h2>
          </div>
          <div className="space-y-5 text-[1.07rem] leading-relaxed text-white/70 lg:col-span-7">
            {city.tier === "proche" ? (
              <>
                <p>
                  Notre siège est à Gratentour, au nord de Toulouse. {city.name} fait partie de notre secteur quotidien : nous pouvons y intervenir en dépannage aux horaires d&apos;ouverture et y programmer rapidement une visite pour un devis.
                </p>
                <p>Pour les travaux, les dates sont fixées avec vous, et vous savez à chaque étape qui intervient et quand.</p>
              </>
            ) : (
              <>
                <p>
                  {city.prep.charAt(0).toUpperCase() + city.prep.slice(1)}, nous travaillons sur des chantiers planifiés. Une visite technique permet de tout mesurer et de chiffrer précisément ; les travaux sont ensuite organisés sur des journées complètes pour avancer vite et limiter les allers-retours.
                </p>
                <p>Le dépannage rapide reste réservé à Toulouse et au nord de l&apos;agglomération : nous préférons vous le dire clairement.</p>
              </>
            )}
            <ul className="space-y-3 border-t border-line-dark pt-6 text-white">
              {["Visite et devis gratuits", "Planning tenu et chantier propre", "Mise en service expliquée, Consuel si requis"].map((t) => (
                <li key={t} className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-signal" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Photos */}
      <section className="py-20 sm:py-24">
        <div className="container-site">
          <div className="flex items-end justify-between gap-6">
            <h2 className="h-section text-3xl sm:text-4xl">Exemples de réalisations</h2>
            <Link href="/realisations/" className="link-underline hidden font-semibold sm:inline">
              Toutes les réalisations
            </Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {photos.map((p) => (
              <figure key={p.src} className="relative aspect-[4/5] overflow-hidden bg-graphite">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
                <figcaption className="label absolute bottom-0 left-0 bg-ink px-3 py-2 text-white/80">{p.title}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-16">
            <Commitments />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line bg-white py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="h-section mt-4 text-3xl sm:text-4xl text-balance">Électricien {city.prep} : vos questions</h2>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={faqs} />
          </div>
        </div>
      </section>

      {/* Communes voisines */}
      <section className="border-t border-line py-16">
        <div className="container-site grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="label text-subtle">Communes voisines</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {city.nearby.map((n) => {
                const page = cityByName(n);
                return (
                  <li key={n}>
                    {page ? (
                      <Link href={`/${page.slug}/`} className="inline-block border border-line bg-white px-3.5 py-2 text-[0.95rem] hover:border-ink">
                        {n}
                      </Link>
                    ) : (
                      <span className="inline-block border border-dashed border-line px-3.5 py-2 text-[0.95rem] text-muted">{n}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          {sameDept.length > 0 && (
            <div>
              <h2 className="label text-subtle">Également en {dept.name}</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {sameDept.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/${c.slug}/`} className="inline-block border border-line bg-white px-3.5 py-2 text-[0.95rem] hover:border-ink">
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Devis */}
      <section className="border-t border-line bg-white py-20 sm:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Devis gratuit</Eyebrow>
            <h2 className="h-section mt-4 text-3xl sm:text-4xl text-balance">Votre projet {city.prep}</h2>
            <p className="mt-5 leading-relaxed text-muted">Quelques informations suffisent : nous vous rappelons pour en parler.</p>
            <a href={SITE.phoneHref} className="mt-8 inline-flex items-center gap-2 text-2xl font-bold tabular-nums hover:text-signal-deep">
              {SITE.phone}
              <ArrowRight className="size-5" />
            </a>
          </div>
          <div className="lg:col-span-8">
            <QuoteForm defaultCity={city.name} />
          </div>
        </div>
      </section>
    </>
  );
}
