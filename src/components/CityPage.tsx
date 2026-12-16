import Link from "next/link";
import { CITIES, cityByName, getDepartment, type City } from "@/content/cities";
import { getService, type Faq } from "@/content/services";
import { PHOTOS } from "@/content/realisations";
import { SITE } from "@/lib/site";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { QuoteForm } from "./QuoteForm";
import { FaqList, PhotoFigure, ServiceRows } from "./sections";
import { ArrowRight, Breadcrumbs, CallButton, InlineLinks, JsonLd, QuoteButton } from "./ui";

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** « à Toulouse » → « de Toulouse », « à Albi » → « d'Albi », « au Fauga » → « du Fauga » */
function ofCity(city: City) {
  if (city.prep.startsWith("au ")) return city.prep.replace(/^au /, "du ");
  return /^[AEIOUYÂÉÈ]/i.test(city.name) ? `d'${city.name}` : `de ${city.name}`;
}

function cityFaqs(city: City): Faq[] {
  const generic: Faq[] =
    city.tier === "proche"
      ? [
          {
            q: `Faites-vous du dépannage électrique ${city.prep} ?`,
            a: `Oui, ${city.name} est dans mon secteur de dépannage : du lundi au jeudi de 8h30 à 18h30, le vendredi de 8h30 à 16h. Je vous annonce le prix du déplacement et du diagnostic au téléphone, avant de venir.`,
          },
          {
            q: `Le devis est-il gratuit ${city.prep} ?`,
            a: `Oui. Je viens voir, je mesure, et je vous envoie un devis détaillé poste par poste. Il est gratuit et ne vous engage à rien.`,
          },
        ]
      : [
          {
            q: `Venez-vous vraiment ${city.prep} ?`,
            a: `Oui, pour des chantiers préparés : rénovation, tableau, mise aux normes, borne de recharge. Je passe d'abord faire une visite, puis je groupe les travaux sur des journées complètes pour limiter les allers-retours.`,
          },
          {
            q: `Faites-vous du dépannage ${city.prep} ?`,
            a: `Non. Je ne peux pas venir dans l'heure ${city.prep} : pour une panne urgente, un électricien du coin sera plus rapide. Je garde le dépannage pour Toulouse et le nord de l'agglomération.`,
          },
          {
            q: "Les frais de déplacement sont-ils facturés ?",
            a: "La visite et le devis sont gratuits. S'il y a des frais de déplacement pour les travaux, ils sont écrits sur le devis, sur une ligne à part.",
          },
        ];
  return city.faq ? [city.faq, ...generic] : generic;
}

function Aside({ city }: { city: City }) {
  const rows: [string, string][] = [
    ["Dépannage", city.tier === "proche" ? "Oui, aux heures d'ouverture" : "Non, chantiers planifiés uniquement"],
    ["Travaux", "Rénovation, tableau, mise aux normes, bornes, éclairage"],
    ["Devis", "Gratuit, détaillé poste par poste"],
    ["Horaires", "Lun–jeu 8h30–18h30 · ven 8h30–16h"],
    ["Depuis", `${SITE.address.city} (${SITE.address.postalCode})`],
  ];
  return (
    <dl className="border-t border-ink">
      {rows.map(([k, v]) => (
        <div
          key={k}
          className={`grid grid-cols-[7.5rem_1fr] gap-4 border-b border-line py-3.5 ${k === "Dépannage" && city.tier === "proche" ? "border-l-2 border-l-ink pl-3" : ""}`}
        >
          <dt className="text-[0.95rem] font-medium text-muted">{k}</dt>
          <dd className="text-[0.95rem] font-medium">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function CityPage({ city }: { city: City }) {
  const dept = getDepartment(city.dept);
  const services = city.focus.map((s) => getService(s)!).filter(Boolean);
  const faqs = cityFaqs(city);
  const index = CITIES.indexOf(city);
  const photos = [0, 4, 8].map((o) => PHOTOS[(index + o) % PHOTOS.length]);
  const sameDept = CITIES.filter((c) => c.dept === city.dept && c.slug !== city.slug).slice(0, 10);
  const proche = city.tier === "proche";

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: `Électricien ${city.prep}`,
            description: `Électricité générale ${city.prep} (${city.postalCode}) : ${services.map((s) => s.shortName.toLowerCase()).join(", ")}.`,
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
            <p className="mt-12 text-[0.95rem] text-body sm:mt-16">
              {dept.name} ({dept.code}) · {city.postalCode}
            </p>
            <h1 className="t-display mt-4 lg:!text-[4.5rem]">Électricien {city.prep}</h1>
            <p className="t-lead mt-7 max-w-2xl">{city.lead}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              {proche ? (
                <>
                  <CallButton variant="signal" label={`Appeler le ${SITE.phone}`} />
                  <QuoteButton variant="outline" />
                </>
              ) : (
                <>
                  <QuoteButton variant="signal">Demander une visite</QuoteButton>
                  <CallButton variant="outline" />
                </>
              )}
            </div>
          </div>
          <aside className="lg:col-span-5 lg:pt-28">
            <Aside city={city} />
          </aside>
        </div>
      </header>

      {/* Contexte local */}
      <section className="py-20 sm:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <h2 className="t-h2 lg:col-span-5">Les installations {ofCity(city)}</h2>
          <div className="lg:col-span-7">
            {(() => {
              const [first, ...rest] = city.local.split(/(?<=[.:])\s+(?=[A-ZÀ-Ý])/);
              return (
                <>
                  <p className="t-lead">{first}</p>
                  {rest.length > 0 && <p className="t-body mt-5">{rest.join(" ")}</p>}
                </>
              );
            })()}
            {city.areas && (
              <div className="mt-10">
                <h3 className="font-semibold">Quartiers où je travaille</h3>
                <InlineLinks className="mt-2 text-body" links={city.areas.map((a) => ({ label: a }))} />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="border-t border-line bg-white py-20 sm:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="t-h2">Ce que je fais {city.prep}</h2>
            <Link href="/services/" className="link-underline mt-6 inline-block font-semibold">
              Tous les services
            </Link>
          </div>
          <div className="lg:col-span-8">
            <ServiceRows services={services} citySuffix={city.prep} />
          </div>
        </div>
      </section>

      {/* Organisation */}
      <section className="bg-ink py-20 text-white sm:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <h2 className="t-h2 text-white lg:col-span-5">
            {proche ? "Dans mon secteur de dépannage" : `${cap(city.prep)}, je viens pour des chantiers préparés`}
          </h2>
          <div className="space-y-5 text-[1.07rem] leading-relaxed text-white/70 lg:col-span-7">
            {proche ? (
              <>
                <p>
                  Je suis basé à Gratentour, au nord de Toulouse. {cap(city.prep)}, je peux passer pour une panne aux heures d&apos;ouverture, et
                  venir voir un projet pour le chiffrer dans la semaine.
                </p>
                <p>Pour les travaux, c&apos;est moi qui viens, aux dates fixées ensemble.</p>
              </>
            ) : (
              <>
                <p>
                  Je commence par une visite : je regarde l&apos;installation, je mesure, je vous pose les bonnes questions. Le devis arrive ensuite,
                  détaillé poste par poste. Les travaux sont groupés sur des journées complètes, pour avancer sans multiplier les trajets.
                </p>
                <p className="text-white">
                  Pour une panne urgente {city.prep}, un électricien du coin sera plus rapide que moi : je ne peux pas venir dans l&apos;heure.
                </p>
              </>
            )}
            <a href={SITE.phoneHref} className="inline-flex items-center gap-2 pt-4 text-xl font-semibold text-white tabular-nums hover:text-signal">
              {SITE.phone}
              <ArrowRight className="size-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Photos */}
      <section className="py-20 sm:py-24">
        <div className="container-site">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="t-h2">Quelques chantiers récents</h2>
              <p className="t-body mt-3">Photos de mes chantiers.</p>
            </div>
            <Link href="/realisations/" className="link-underline hidden font-semibold sm:inline">
              Toutes les photos
            </Link>
          </div>
          <div className="mt-10 grid gap-x-5 gap-y-8 sm:grid-cols-3">
            {photos.map((p) => (
              <PhotoFigure key={p.src} src={p.src} alt={p.alt} title={p.title} spec={p.tag} sizes="(min-width: 640px) 33vw, 100vw" />
            ))}
          </div>
          <Link href="/realisations/" className="link-underline mt-8 inline-block font-semibold sm:hidden">
            Toutes les photos
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line bg-white py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <h2 className="t-h2 lg:col-span-4">Électricien {city.prep} : vos questions</h2>
          <div className="lg:col-span-8">
            <FaqList items={faqs} openFirst />
          </div>
        </div>
      </section>

      {/* Communes voisines */}
      <section className="border-t border-line py-16">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <h2 className="t-h3 lg:col-span-4">Autour {ofCity(city)}</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
            <div>
              <p className="font-semibold">Communes voisines</p>
              <InlineLinks
                className="mt-2"
                links={city.nearby.map((n) => {
                  const page = cityByName(n);
                  return { label: n, href: page ? `/${page.slug}/` : undefined };
                })}
              />
            </div>
            {sameDept.length > 0 && (
              <div>
                <p className="font-semibold">Aussi en {dept.name}</p>
                <InlineLinks className="mt-2" links={sameDept.map((c) => ({ label: c.name, href: `/${c.slug}/` }))} />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Devis */}
      <section id="contact" className="border-t border-line bg-paper py-20 sm:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="t-h2">Votre projet {city.prep}</h2>
            <p className="t-body mt-4">Dites-moi ce qu&apos;il y a à faire {city.prep}, je vous rappelle.</p>
            <a href={SITE.phoneHref} className="mt-8 inline-flex items-center gap-2 text-2xl font-bold tabular-nums hover:text-signal-deep">
              {SITE.phone}
              <ArrowRight className="size-5" />
            </a>
          </div>
          <div className="border border-line bg-white p-6 sm:p-10 lg:col-span-8">
            <QuoteForm defaultCity={city.name} />
          </div>
        </div>
      </section>
    </>
  );
}
