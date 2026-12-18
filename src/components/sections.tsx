import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { blurProps } from "@/content/blur";
import { SERVICES, type Block, type Faq, type Service } from "@/content/services";
import { ArrowRight, CallButton, PhoneIcon, QuoteButton } from "./ui";

/* ——— FAQ (accordéon natif, sans JavaScript) ——— */
export function FaqList({ items, dark = false, openFirst = false }: { items: Faq[]; dark?: boolean; openFirst?: boolean }) {
  return (
    <div className={`border-t ${dark ? "border-line-dark" : "border-line"}`}>
      {items.map((f, i) => (
        <details key={f.q} open={openFirst && i === 0} className={`group border-b ${dark ? "border-line-dark" : "border-line"}`}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-left">
            <h3 className={`text-lg font-semibold leading-snug sm:text-xl ${dark ? "text-white" : "text-ink"}`}>{f.q}</h3>
            <span
              aria-hidden="true"
              className={`relative mt-1.5 size-4 shrink-0 before:absolute before:inset-x-0 before:top-1/2 before:h-[1.5px] before:-translate-y-1/2 before:bg-current after:absolute after:inset-y-0 after:left-1/2 after:w-[1.5px] after:-translate-x-1/2 after:bg-current after:transition-transform group-open:after:scale-y-0 ${dark ? "text-white" : "text-ink"}`}
            />
          </summary>
          <p className={`max-w-3xl pb-7 pr-10 text-[1.02rem] leading-relaxed ${dark ? "text-white/65" : "text-body"}`}>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/* ——— Bandeau d'appel à l'action (papier, boutons jaunes) ——— */
export function CtaBand({
  title = "Une panne, des travaux à prévoir ? Appelez-moi",
  text = "Du lundi au jeudi de 8h30 à 18h30, le vendredi jusqu’à 16h. Le devis est gratuit.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="border-t border-line bg-paper">
      <div className="container-site grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 className="t-h2">{title}</h2>
          <p className="t-body mt-4 max-w-xl">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
          <CallButton variant="signal" label={`Appeler le ${SITE.phone}`} />
          <QuoteButton variant="outline" />
        </div>
      </div>
    </section>
  );
}

/* ——— Liste des services ——— */
export function ServiceRows({ services = SERVICES, citySuffix }: { services?: Service[]; citySuffix?: string }) {
  return (
    <ul>
      {services.map((s) => (
        <li key={s.slug}>
          <Link href={`/${s.slug}/`} className="group grid grid-cols-[1fr_auto] items-center gap-x-6 border-t border-ink/15 py-5 sm:py-7">
            <span>
              <span className="t-index block group-hover:underline decoration-2 underline-offset-[6px]">
                {s.shortName}
                {citySuffix && <span className="sr-only"> {citySuffix}</span>}
              </span>
              <span className="t-body mt-2 hidden max-w-[38rem] sm:block">{s.summary}</span>
            </span>
            <span className="flex size-11 items-center justify-center border border-ink/20 transition-colors group-hover:border-ink group-hover:bg-night group-hover:text-white">
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* ——— Déroulé d'un chantier ——— */
export const METHOD = [
  {
    title: "Vous m’appelez",
    text: "Ou vous m’écrivez avec le formulaire. Je vous pose quelques questions sur le logement, et on fixe une visite si besoin.",
    get: "un rappel et une date de visite",
  },
  {
    title: "Je passe voir",
    text: "J’ouvre le tableau, je regarde par où passer les câbles, je prends les mesures. Le devis suit, gratuit, poste par poste.",
    get: "un devis détaillé ligne par ligne",
  },
  {
    title: "Les travaux",
    text: "Aux dates fixées ensemble. Je protège les sols et je range chaque soir. Si j’ouvre un mur et trouve un problème imprévu, je vous appelle avant de toucher au devis.",
    get: "un chantier propre, sans supplément non validé",
  },
  {
    title: "La mise en service",
    text: "J’essaie chaque circuit, j’étiquette le tableau et je vous montre comment couper et réarmer. Si le Consuel est obligatoire, je monte le dossier et je le dépose.",
    get: "un tableau repéré, et l’attestation Consuel si elle est requise",
  },
];

export function MethodRail() {
  return (
    <ol className="mt-12 grid gap-10 border-l border-ink/20 pl-6 lg:grid-cols-4 lg:gap-8 lg:border-l-0 lg:border-t lg:pl-0">
      {METHOD.map((m, i) => (
        <li key={m.title} className="relative lg:pt-8">
          <span aria-hidden="true" className="absolute -left-[29px] top-3 size-2.5 bg-night lg:-top-[5px] lg:left-0" />
          <span aria-hidden="true" className="t-display block !text-[3.5rem] text-ink/35 lg:!text-[4.5rem]">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="t-h3 mt-2">{m.title}</h3>
          <p className="t-body mt-3">{m.text}</p>
          <p className="mt-5 border-t border-line pt-4 text-[0.95rem]">
            <span className="label mr-2 text-muted">Vous recevez</span>
            {m.get}
          </p>
        </li>
      ))}
    </ol>
  );
}

/* ——— Rendu des blocs de contenu d'une page service ——— */
export function ContentBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-20 sm:space-y-24">
      {blocks.map((b) => {
        switch (b.type) {
          case "text":
            return (
              <section key={b.heading} className="grid gap-6 lg:grid-cols-12">
                <h2 className="t-h2 lg:col-span-5">{b.heading}</h2>
                <div className="space-y-5 lg:col-span-7">
                  {b.paragraphs.map((p, i) => (
                    <p key={p.slice(0, 32)} className={i === 0 ? "t-lead" : "t-body"}>
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            );
          case "list":
            return (
              <section key={b.heading} className="grid gap-6 lg:grid-cols-12">
                <h2 className="t-h2 lg:col-span-5">{b.heading}</h2>
                <div className="lg:col-span-7">
                  {b.intro && <p className="t-body mb-5">{b.intro}</p>}
                  <ul className="dash-list border-t border-line">
                    {b.items.map((it) => (
                      <li key={it} className="border-b border-line py-4 text-[1.05rem] leading-relaxed before:!top-[1.75rem]">
                        {it.charAt(0).toUpperCase() + it.slice(1)}
                      </li>
                    ))}
                  </ul>
                  {b.outro && <p className="t-body mt-5">{b.outro}</p>}
                </div>
              </section>
            );
          case "steps":
            return (
              <section key={b.heading} className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <h2 className="t-h2">{b.heading}</h2>
                  {b.intro && <p className="t-body mt-4">{b.intro}</p>}
                </div>
                <ol className="border-l border-ink/20 lg:col-span-7">
                  {b.steps.map((s, i) => (
                    <li key={s.title} className="relative pb-10 pl-8 last:pb-0">
                      <span aria-hidden="true" className="absolute -left-[5px] top-2 size-2.5 bg-night" />
                      <p className="font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</p>
                      <h3 className="t-h3 mt-1">{s.title}</h3>
                      <p className="t-body mt-2">{s.text}</p>
                    </li>
                  ))}
                </ol>
              </section>
            );
          case "cards":
            return (
              <section key={b.heading} className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <h2 className="t-h2">{b.heading}</h2>
                  {b.intro && <p className="t-body mt-4">{b.intro}</p>}
                </div>
                <dl className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7">
                  {b.cards.map((c) => (
                    <div key={c.title} className="border-t border-line py-5">
                      <dt className="t-h3">{c.title}</dt>
                      <dd className="t-body mt-2">{c.text}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            );
          case "callout":
            return (
              <aside
                key={b.heading}
                className={`grid gap-4 border-l-[3px] p-7 sm:grid-cols-12 sm:p-10 ${b.tone === "warning" ? "border-white bg-night text-white" : "border-ink bg-surface"}`}
              >
                <p className={`text-[0.95rem] font-semibold sm:col-span-3 ${b.tone === "warning" ? "text-white" : "text-ink"}`}>
                  {b.tone === "warning" ? "Important" : "À savoir"}
                </p>
                <div className="sm:col-span-9">
                  <h2 className="t-h3 !text-2xl">{b.heading}</h2>
                  <p className={`mt-3 text-[1.05rem] leading-relaxed ${b.tone === "warning" ? "text-white/75" : "text-body"}`}>{b.text}</p>
                </div>
              </aside>
            );
        }
      })}
    </div>
  );
}

/* ——— Photo avec légende dessous ——— */
export function PhotoFigure({
  src,
  alt,
  title,
  spec,
  preload = false,
  aspect = "aspect-[4/5]",
  className = "",
  imgClassName = "",
  sizes = "(min-width: 1024px) 40vw, 100vw",
}: {
  src: string;
  alt: string;
  title?: string;
  spec?: string;
  preload?: boolean;
  aspect?: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
}) {
  return (
    <figure className={className}>
      <div className={`relative overflow-hidden bg-graphite ${aspect}`}>
        <Image src={src} alt={alt} fill sizes={sizes} preload={preload} fetchPriority={preload ? "high" : undefined} className={`object-cover ${imgClassName}`} {...blurProps(src)} />
      </div>
      {(title || spec) && (
        <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          {title && <span className="text-[0.95rem] font-medium">{title}</span>}
          {spec && <span className="label text-muted">{spec}</span>}
        </figcaption>
      )}
    </figure>
  );
}

/* ——— Me joindre ——— */
export function ContactCard({ extra }: { extra?: React.ReactNode }) {
  return (
    <div className="bg-night p-8 text-white sm:p-10">
      <p className="t-h3">Me joindre</p>
      <a href={SITE.phoneHref} className="mt-6 flex items-center gap-3 text-3xl font-bold tabular-nums hover:text-muted sm:text-4xl">
        <PhoneIcon className="size-6" />
        {SITE.phone}
      </a>
      <a href={`mailto:${SITE.email}`} className="mt-2 block text-white/70 hover:text-white">
        {SITE.email}
      </a>
      <dl className="mt-8 space-y-2 border-t border-line-dark pt-6 text-[0.95rem]">
        {SITE.hours.map((h) => (
          <div key={h.days} className="flex justify-between gap-4">
            <dt className="text-white/55">{h.days}</dt>
            <dd className="font-mono text-[0.85rem] tabular-nums">{h.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 border-t border-line-dark pt-6 text-[0.95rem] text-white/60">
        {SITE.address.street}
        <br />
        {SITE.address.postalCode} {SITE.address.city}
        <br />
        <a href={SITE.directionsUrl} target="_blank" rel="noopener noreferrer" className="link-underline mt-2 inline-block text-white">
          Itinéraire ↗
        </a>
      </p>
      {extra}
    </div>
  );
}

/* ——— Plaque signalétique : des « modules » côte à côte, comme sur un rail de tableau ——— */
export function RatingPlate() {
  const rows: [string, React.ReactNode][] = [
    ["Entreprise", "E-CONNEX (EI)"],
    ["Électricien", `depuis ${SITE.experienceSince}`],
    ["Créée", "octobre 2021"],
    [
      "SIRET",
      <>
        {SITE.siret}{" "}
        <a href={SITE.siretCheckUrl} target="_blank" rel="noopener noreferrer" className="link-underline whitespace-nowrap text-[0.85rem] font-medium text-muted">
          Vérifier ↗
        </a>
      </>,
    ],
    ["Assurance", "Décennale"],
    ["Siège", `${SITE.address.city} (${SITE.address.postalCode.slice(0, 2)})`],
  ];
  return (
    <dl className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3 xl:grid-cols-[1fr_1fr_1fr_1.6fr_1fr_1fr]">
      {rows.map(([k, v]) => (
        <div key={k} className="bg-surface px-4 py-4 sm:px-5 xl:py-5">
          <dt className="label text-muted">{k}</dt>
          <dd className="mt-1.5 text-[0.98rem] font-semibold">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
