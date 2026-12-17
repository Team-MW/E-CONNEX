import Image from "next/image";
import { blurProps } from "@/content/blur";
import { getService, type Service } from "@/content/services";
import { CITIES } from "@/content/cities";
import { BEFORE_AFTER } from "@/content/realisations";
import { SITE } from "@/lib/site";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { BeforeAfterCaption } from "./BeforeAfterGallery";
import { CompareSlider } from "./CompareSlider";
import { SchemaBorne } from "./SchemaBorne";
import { TableauAnnote } from "./TableauAnnote";
import { ContentBlocks, CtaBand, FaqList, ServiceRows } from "./sections";
import { Breadcrumbs, CallButton, InlineLinks, JsonLd, QuoteButton } from "./ui";

function Facts({ facts }: { facts: [string, string][] }) {
  return (
    <dl className="border-t border-ink">
      {facts.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-3.5">
          <dt className="text-[0.95rem] font-medium text-muted">{k}</dt>
          <dd className="text-[0.95rem] font-medium">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function AvantDappeler() {
  return (
    <div className="border border-ink bg-surface p-6 sm:p-8">
      <p className="t-h3">Avant d’appeler</p>
      <ol className="mt-5 space-y-4">
        <li className="grid grid-cols-[2rem_1fr] gap-2">
          <span className="label pt-1">01</span>
          <span className="t-body !text-[0.98rem]">
            Les voisins ont-ils du courant ? Sinon, c’est le réseau : appelez le dépannage Enedis,{" "}
            <a href={SITE.enedisDepannage.href} className="link-underline whitespace-nowrap font-semibold text-ink">
              {SITE.enedisDepannage.label}
            </a>{" "}
            pour la Haute-Garonne.
          </span>
        </li>
        <li className="grid grid-cols-[2rem_1fr] gap-2">
          <span className="label pt-1">02</span>
          <span className="t-body !text-[0.98rem]">Quel disjoncteur est descendu ? Notez son étiquette.</span>
        </li>
        <li className="grid grid-cols-[2rem_1fr] gap-2">
          <span className="label pt-1">03</span>
          <span className="t-body !text-[0.98rem]">Il redescend dès que vous le relevez ? Débranchez les appareils de ce circuit et réessayez une fois.</span>
        </li>
      </ol>
      <p className="mt-6 border-t border-line pt-5 font-semibold">
        Odeur de brûlé ou prise qui chauffe : coupez le disjoncteur général et ne réarmez pas.
      </p>
    </div>
  );
}

export function ServicePage({ service }: { service: Service }) {
  const related = service.related.map((s) => getService(s)!).filter(Boolean);
  const near = CITIES.filter((c) => c.tier === "proche" && c.focus.includes(service.slug));
  const far = CITIES.filter((c) => c.tier === "region" && c.focus.includes(service.slug));
  const pairs = BEFORE_AFTER.filter((b) => b.service === service.slug);
  const isDepannage = service.slug === "depannage-electrique-toulouse";
  const isTableau = service.slug === "tableau-electrique-toulouse";

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({ name: service.name, description: service.metaDescription, url: `/${service.slug}/` }),
          faqSchema(service.faqs),
        ]}
      />

      <header className="border-b border-line bg-surface">
        <div className="container-site grid gap-12 pt-8 pb-14 lg:grid-cols-12 lg:pb-20">
          <div className="lg:col-span-7">
            <Breadcrumbs crumbs={[{ name: "Services", href: "/services/" }, { name: service.shortName, href: `/${service.slug}/` }]} />
            <h1 className="t-display mt-12 sm:mt-16 lg:!text-[4.5rem]">{service.h1}</h1>
            <p className="t-lead mt-7 max-w-2xl">{service.intro}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <CallButton variant="signal" label={`Appeler le ${SITE.phone}`} />
              <QuoteButton variant="outline" />
            </div>
            <div className="mt-12 max-w-2xl">
              <Facts facts={service.facts} />
            </div>
          </div>

          <div className="lg:col-span-5 lg:pt-10">
            {service.visual === "photo" && service.image && (
              <figure>
                <div className="relative aspect-[4/5] overflow-hidden bg-graphite sm:aspect-[16/10] lg:aspect-[4/5]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt ?? ""}
                    fill
                    preload
                    fetchPriority="high"
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover" {...blurProps(service.image)} />
                </div>
                {service.imageSpec && <figcaption className="label mt-3 text-muted">{service.imageSpec}</figcaption>}
              </figure>
            )}
            {service.visual === "borne" && (
              <figure className="border border-line bg-paper p-6 sm:p-8">
                <SchemaBorne className="w-full text-ink" legend />
                <figcaption className="label mt-5 text-muted">Raccordement type d’une borne en maison</figcaption>
              </figure>
            )}
            {service.visual === "fiche" && isDepannage && <AvantDappeler />}
            {service.visual === "fiche" && !isDepannage && (
              <div className="border border-line bg-paper p-8">
                <p className="t-h3">{service.shortName}</p>
                <p className="t-body mt-3">{service.summary}</p>
                <p className="mt-8 border-t border-line pt-5 text-[0.95rem] text-body">
                  Visite et devis gratuits. Je vous montre le fonctionnement avant de partir.
                </p>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="container-site py-20 sm:py-28">
        <ContentBlocks blocks={service.blocks} />
      </div>

      {isTableau && (
        <section className="border-t border-line bg-surface py-20 sm:py-24">
          <div className="container-site">
            <h2 className="t-h2 mb-12">Un tableau qu’on sait lire</h2>
            <TableauAnnote heading={false} />
          </div>
        </section>
      )}

      {pairs.length === 1 && (
        <section className="border-t border-line bg-paper py-20 sm:py-24">
          <div className="container-site grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <CompareSlider item={pairs[0]} aspect="4 / 5" sizes="(min-width: 1024px) 40rem, 100vw" />
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <h2 className="t-h2">Sur le chantier</h2>
              <p className="t-body mt-4">Même endroit, avant et après. Faites glisser la photo pour comparer.</p>
              <div className="mt-10 border-t border-ink pt-6">
                <BeforeAfterCaption item={pairs[0]} showText as="div" />
              </div>
            </div>
          </div>
        </section>
      )}

      {pairs.length > 1 && (
        <section className="border-t border-line bg-paper py-20 sm:py-24">
          <div className="container-site">
            <h2 className="t-h2">Sur le chantier</h2>
            <p className="t-body mt-3">Même endroit, avant et après. Faites glisser la photo pour comparer.</p>
            <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {pairs.map((p) => (
                <figure key={p.id}>
                  <CompareSlider item={p} aspect="3 / 4" sizes="(min-width: 1024px) 25rem, (min-width: 640px) 50vw, 100vw" />
                  <BeforeAfterCaption item={p} />
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-line bg-surface py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="t-h2">Vos questions</h2>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={service.faqs} openFirst />
          </div>
        </div>
      </section>

      {(near.length > 0 || far.length > 0) && (
        <section className="border-t border-line py-16">
          <div className="container-site grid gap-10 lg:grid-cols-12">
            <h2 className="t-h3 lg:col-span-4">{service.shortName} : où j’interviens</h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
              {near.length > 0 && (
                <div>
                  <p className="font-semibold">Dépannage et travaux</p>
                  <InlineLinks className="mt-2" links={near.map((c) => ({ href: `/${c.slug}/`, label: c.name }))} />
                </div>
              )}
              {far.length > 0 && (
                <div>
                  <p className="font-semibold">Chantiers planifiés</p>
                  <InlineLinks className="mt-2" links={far.map((c) => ({ href: `/${c.slug}/`, label: c.name }))} />
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-line bg-surface py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <h2 className="t-h2 lg:col-span-4">Services associés</h2>
          <div className="lg:col-span-8">
            <ServiceRows services={related} />
          </div>
        </div>
      </section>

      <CtaBand title={service.cta} />
    </>
  );
}
