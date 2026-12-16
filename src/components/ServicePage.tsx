import Image from "next/image";
import Link from "next/link";
import { getService, type Service } from "@/content/services";
import { CITIES } from "@/content/cities";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { ContentBlocks, CtaBand, FaqList, ServiceRows } from "./sections";
import { Breadcrumbs, CallButton, Check, Eyebrow, JsonLd, QuoteButton } from "./ui";

export function ServicePage({ service }: { service: Service }) {
  const related = service.related.map((s) => getService(s)!).filter(Boolean);
  const cities = CITIES.filter((c) => c.focus.includes(service.slug));

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({ name: service.name, description: service.metaDescription, url: `/${service.slug}/` }),
          faqSchema(service.faqs),
        ]}
      />

      <header className="border-b border-line bg-white">
        <div className="container-site grid gap-12 pt-8 pb-14 lg:grid-cols-12 lg:pb-20">
          <div className="lg:col-span-7">
            <Breadcrumbs crumbs={[{ name: "Services", href: "/services/" }, { name: service.shortName, href: `/${service.slug}/` }]} />
            <Eyebrow className="mt-12 sm:mt-16">
              {service.code} · {service.name}
            </Eyebrow>
            <h1 className="h-display mt-6 text-[2.5rem] sm:text-6xl lg:text-[4.1rem] text-balance">{service.h1}</h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted text-pretty">{service.intro}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <QuoteButton variant="signal" />
              <CallButton variant="outline" />
            </div>
          </div>
          <div className="lg:col-span-5 lg:pt-8">
            <figure className="relative aspect-[4/3] overflow-hidden bg-graphite lg:aspect-[4/5]">
              <Image src={service.image} alt={service.imageAlt} fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </figure>
          </div>
        </div>
        <div className="border-t border-line">
          <ul className="container-site grid gap-x-8 gap-y-3 py-5 sm:grid-cols-3">
            {service.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2.5 text-[0.95rem] font-medium">
                <Check className="size-4 text-signal-deep" />
                {h}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="container-site py-20 sm:py-28">
        <ContentBlocks blocks={service.blocks} />
      </div>

      <section className="border-t border-line bg-white py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Questions fréquentes</Eyebrow>
            <h2 className="h-section mt-4 text-3xl sm:text-4xl">{service.shortName} : vos questions.</h2>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={service.faqs} />
          </div>
        </div>
      </section>

      {cities.length > 0 && (
        <section className="border-t border-line py-16">
          <div className="container-site">
            <h2 className="label text-subtle">
              {service.shortName} : principales communes d&apos;intervention
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {cities.map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}/`} className="inline-block border border-line bg-white px-3.5 py-2 text-[0.95rem] hover:border-ink">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="border-t border-line py-20 sm:py-24">
        <div className="container-site">
          <h2 className="h-section text-3xl sm:text-4xl">Services associés</h2>
          <div className="mt-10">
            <ServiceRows services={related} />
          </div>
        </div>
      </section>

      <CtaBand title={`Un projet de ${service.keyword} ?`} />
    </>
  );
}
