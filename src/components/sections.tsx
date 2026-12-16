import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { SERVICES, type Block, type Faq, type Service } from "@/content/services";
import { ArrowRight, CallButton, Check, Eyebrow, QuoteButton } from "./ui";

/* ——— FAQ (accordéon natif, sans JavaScript) ——— */
export function FaqList({ items, dark = false }: { items: Faq[]; dark?: boolean }) {
  return (
    <div className={`border-t ${dark ? "border-line-dark" : "border-line"}`}>
      {items.map((f) => (
        <details key={f.q} className={`group border-b ${dark ? "border-line-dark" : "border-line"}`}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-left">
            <h3 className={`text-lg font-semibold leading-snug sm:text-xl ${dark ? "text-white" : "text-ink"}`}>{f.q}</h3>
            <span
              aria-hidden="true"
              className={`relative mt-1.5 size-4 shrink-0 before:absolute before:inset-x-0 before:top-1/2 before:h-[1.5px] before:-translate-y-1/2 before:bg-current after:absolute after:inset-y-0 after:left-1/2 after:w-[1.5px] after:-translate-x-1/2 after:bg-current after:transition-transform group-open:after:scale-y-0 ${dark ? "text-white" : "text-ink"}`}
            />
          </summary>
          <p className={`max-w-3xl pb-7 pr-10 text-[1.02rem] leading-relaxed ${dark ? "text-white/65" : "text-muted"}`}>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/* ——— Bandeau d'appel à l'action ——— */
export function CtaBand({
  title = "Un projet, une panne, une question ?",
  text = "Expliquez-nous votre besoin : nous vous rappelons rapidement et le devis est gratuit.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-signal">
      <div className="container-site grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 className="h-section text-4xl sm:text-5xl text-balance">{title}</h2>
          <p className="mt-5 max-w-xl text-lg text-ink/75">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
          <QuoteButton variant="ink" />
          <CallButton variant="outline" />
        </div>
      </div>
    </section>
  );
}

/* ——— Liste des services, présentée comme les rangées d'un tableau ——— */
export function ServiceRows({ services = SERVICES, citySuffix }: { services?: Service[]; citySuffix?: string }) {
  return (
    <ul className="border-t border-line">
      {services.map((s) => (
        <li key={s.slug} className="border-b border-line">
          <Link href={`/${s.slug}/`} className="group grid grid-cols-[3rem_1fr_auto] items-start gap-4 py-6 sm:grid-cols-[4rem_minmax(0,22rem)_1fr_auto] sm:gap-8 sm:py-7">
            <span className="font-mono text-sm text-subtle pt-1">{s.code}</span>
            <span className="text-xl font-semibold leading-tight tracking-[-0.01em] sm:text-2xl group-hover:underline decoration-signal-deep decoration-2 underline-offset-[6px]">
              {s.shortName}
              {citySuffix && <span className="sr-only"> {citySuffix}</span>}
            </span>
            <span className="col-start-2 text-[0.98rem] leading-relaxed text-muted sm:col-start-auto">{s.summary}</span>
            <span className="row-start-1 col-start-3 flex size-10 items-center justify-center border border-line transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-white sm:col-start-4">
              <ArrowRight />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* ——— Engagements ——— */
export const COMMITMENTS = [
  { title: "Devis gratuit et détaillé", text: "Chaque poste chiffré avant le début des travaux. Pas de surprise sur la facture." },
  { title: "Garantie décennale", text: "Nos travaux sont couverts pendant dix ans." },
  { title: "Norme NF C 15-100", text: "Installations conformes, contrôlées et essayées avant la mise en service." },
  { title: "Consuel pris en charge", text: "Dossier préparé et déposé lorsque l'attestation est nécessaire." },
  { title: "Chantier propre", text: "Protection des sols, rangement chaque soir, explications à la fin." },
];

export function Commitments({ dark = false }: { dark?: boolean }) {
  return (
    <ul className={`grid gap-px sm:grid-cols-2 lg:grid-cols-5 ${dark ? "bg-line-dark" : "bg-line"}`}>
      {COMMITMENTS.map((c, i) => (
        <li key={c.title} className={`p-6 ${dark ? "bg-graphite" : "bg-white"}`}>
          <span className={`font-mono text-xs ${dark ? "text-signal" : "text-subtle"}`}>{String(i + 1).padStart(2, "0")}</span>
          <h3 className={`mt-6 text-lg font-semibold leading-snug ${dark ? "text-white" : ""}`}>{c.title}</h3>
          <p className={`mt-2 text-[0.95rem] leading-relaxed ${dark ? "text-white/60" : "text-muted"}`}>{c.text}</p>
        </li>
      ))}
    </ul>
  );
}

/* ——— Méthode ——— */
export const METHOD = [
  { title: "Premier contact", text: "Par téléphone ou via le formulaire. Nous cernons votre besoin et fixons une visite si nécessaire." },
  { title: "Visite et devis", text: "Nous venons voir l'installation et vous remettons un devis gratuit, détaillé ligne par ligne." },
  { title: "Travaux", text: "Aux dates convenues, sur un chantier protégé et rangé. Vous savez toujours où on en est." },
  { title: "Mise en service", text: "Essais, repérage du tableau, explications. Consuel déposé quand il est requis." },
];

export function MethodSteps({ dark = false }: { dark?: boolean }) {
  return (
    <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
      {METHOD.map((m, i) => (
        <li key={m.title} className={`border-t-2 pt-6 ${dark ? "border-signal" : "border-ink"}`}>
          <span className={`font-mono text-sm ${dark ? "text-white/45" : "text-subtle"}`}>Étape {i + 1}</span>
          <h3 className={`mt-3 text-xl font-semibold ${dark ? "text-white" : ""}`}>{m.title}</h3>
          <p className={`mt-3 leading-relaxed ${dark ? "text-white/60" : "text-muted"}`}>{m.text}</p>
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
                <h2 className="h-section text-3xl sm:text-4xl lg:col-span-5 text-balance">{b.heading}</h2>
                <div className="space-y-5 text-[1.07rem] leading-relaxed text-steel lg:col-span-7">
                  {b.paragraphs.map((p) => (
                    <p key={p.slice(0, 32)}>{p}</p>
                  ))}
                </div>
              </section>
            );
          case "list":
            return (
              <section key={b.heading} className="grid gap-6 lg:grid-cols-12">
                <h2 className="h-section text-3xl sm:text-4xl lg:col-span-5 text-balance">{b.heading}</h2>
                <div className="lg:col-span-7">
                  {b.intro && <p className="mb-5 text-[1.07rem] text-steel">{b.intro}</p>}
                  <ul className="border-t border-line">
                    {b.items.map((it) => (
                      <li key={it} className="flex gap-4 border-b border-line py-4 text-[1.05rem] leading-relaxed">
                        <Check className="mt-1 size-4 shrink-0 text-signal-deep" />
                        <span>{it.charAt(0).toUpperCase() + it.slice(1)}</span>
                      </li>
                    ))}
                  </ul>
                  {b.outro && <p className="mt-5 text-[1.07rem] leading-relaxed text-steel">{b.outro}</p>}
                </div>
              </section>
            );
          case "steps":
            return (
              <section key={b.heading}>
                <h2 className="h-section max-w-2xl text-3xl sm:text-4xl text-balance">{b.heading}</h2>
                {b.intro && <p className="mt-4 max-w-2xl text-lg text-muted">{b.intro}</p>}
                <ol className={`mt-10 grid gap-8 sm:grid-cols-2 ${b.steps.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
                  {b.steps.map((s, i) => (
                    <li key={s.title} className="border-t-2 border-ink pt-5">
                      <span className="font-mono text-sm text-subtle">{String(i + 1).padStart(2, "0")}</span>
                      <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
                      <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
                    </li>
                  ))}
                </ol>
              </section>
            );
          case "cards":
            return (
              <section key={b.heading}>
                <h2 className="h-section max-w-2xl text-3xl sm:text-4xl text-balance">{b.heading}</h2>
                {b.intro && <p className="mt-4 max-w-2xl text-lg text-muted">{b.intro}</p>}
                <ul className={`mt-10 grid gap-px bg-line sm:grid-cols-2 ${b.cards.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"} border border-line`}>
                  {b.cards.map((c) => (
                    <li key={c.title} className="bg-white p-6 sm:p-7">
                      <h3 className="text-lg font-semibold">{c.title}</h3>
                      <p className="mt-2.5 leading-relaxed text-muted">{c.text}</p>
                    </li>
                  ))}
                </ul>
              </section>
            );
          case "callout":
            return (
              <aside
                key={b.heading}
                className={`grid gap-4 border-l-4 p-7 sm:grid-cols-12 sm:p-10 ${
                  b.tone === "warning" ? "border-signal bg-ink text-white" : b.tone === "info" ? "border-ink bg-white" : "border-signal-deep bg-white"
                }`}
              >
                <p className={`label sm:col-span-3 ${b.tone === "warning" ? "text-signal" : "text-subtle"}`}>{b.tone === "warning" ? "Important" : "À savoir"}</p>
                <div className="sm:col-span-9">
                  <h2 className="text-2xl font-semibold">{b.heading}</h2>
                  <p className={`mt-3 text-[1.05rem] leading-relaxed ${b.tone === "warning" ? "text-white/75" : "text-steel"}`}>{b.text}</p>
                </div>
              </aside>
            );
        }
      })}
    </div>
  );
}

/* ——— Carte photo ——— */
export function PhotoFigure({
  src,
  alt,
  caption,
  priority = false,
  className = "",
  sizes = "(min-width: 1024px) 40vw, 100vw",
}: {
  src: string;
  alt: string;
  caption?: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
}) {
  return (
    <figure className={`relative overflow-hidden bg-graphite ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      {caption && (
        <figcaption className="label absolute bottom-0 left-0 bg-ink px-3 py-2 text-white/80">{caption}</figcaption>
      )}
    </figure>
  );
}

/* ——— Bloc coordonnées ——— */
export function ContactCard() {
  return (
    <div className="bg-ink p-8 text-white sm:p-10">
      <Eyebrow className="text-white/50">Joindre E-CONNEX</Eyebrow>
      <a href={SITE.phoneHref} className="mt-6 block text-3xl font-bold tabular-nums hover:text-signal sm:text-4xl">
        {SITE.phone}
      </a>
      <a href={`mailto:${SITE.email}`} className="mt-2 block text-white/70 hover:text-white">
        {SITE.email}
      </a>
      <dl className="mt-8 space-y-2 border-t border-line-dark pt-6 text-[0.95rem]">
        {SITE.hours.map((h) => (
          <div key={h.days} className="flex justify-between gap-4">
            <dt className="text-white/55">{h.days}</dt>
            <dd className="tabular-nums">{h.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 border-t border-line-dark pt-6 text-[0.95rem] text-white/55">
        {SITE.address.street}
        <br />
        {SITE.address.postalCode} {SITE.address.city}
      </p>
    </div>
  );
}
