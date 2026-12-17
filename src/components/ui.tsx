import Link from "next/link";
import type { ReactNode } from "react";
import { SITE } from "@/lib/site";
import { breadcrumbSchema, type Crumb } from "@/lib/schema";

/**
 * Données structurées : un <script> par objet. Un tableau JSON au premier niveau est valide,
 * mais certains lecteurs (extensions, aperçus du navigateur) attendent un objet et plantent.
 */
export function JsonLd({ data }: { data: object | object[] }) {
  const items = Array.isArray(data) ? data : [data];
  return (
    <>
      {items.map((item, i) => (
        <script
          key={i}
          type="application/ld+json"
          // Contenu généré par nos soins : on échappe "<" pour éviter toute fermeture de balise.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, "\\u003c") }}
        />
      ))}
    </>
  );
}

export function ArrowRight({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

export function PhoneIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path
        d="M5.2 1.8 6.6 5 5 6.1a8.3 8.3 0 0 0 4.9 4.9L11 9.4l3.2 1.4v2.6c0 .5-.4.9-.9.9A12.4 12.4 0 0 1 1.7 2.7c0-.5.4-.9.9-.9h2.6Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type Variant = "signal" | "ink" | "outline" | "outline-light";

export function CallButton({ variant = "signal", label, className = "" }: { variant?: Variant; label?: string; className?: string }) {
  return (
    <a href={SITE.phoneHref} className={`btn-${variant} ${className}`}>
      <PhoneIcon />
      {label ?? SITE.phone}
    </a>
  );
}

export function QuoteButton({ variant = "ink", children = "Décrire mon projet", className = "" }: { variant?: Variant; children?: ReactNode; className?: string }) {
  return (
    <Link href="/contact/" className={`btn-${variant} ${className}`}>
      {children}
      <ArrowRight />
    </Link>
  );
}

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  const all = [{ name: "Accueil", href: "/" }, ...crumbs];
  return (
    <>
      <JsonLd data={breadcrumbSchema(all)} />
      <nav aria-label="Fil d’Ariane" className="text-[0.85rem] text-muted">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {all.map((c, i) => (
            <li key={c.href} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true" className="text-subtle">/</span>}
              {i === all.length - 1 ? (
                <span aria-current="page" className="text-ink">
                  {c.name}
                </span>
              ) : (
                <Link href={c.href} className="hover:text-ink hover:underline">
                  {c.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

/** En-tête des pages intérieures */
export function PageHeader({
  crumbs,
  kicker,
  title,
  intro,
  aside,
  children,
}: {
  crumbs: Crumb[];
  /** Petite ligne au-dessus du titre (sans) */
  kicker?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="border-b border-line bg-surface">
      <div className="container-site pt-8 pb-14 sm:pb-20">
        <Breadcrumbs crumbs={crumbs} />
        <div className={`mt-12 sm:mt-16 ${aside ? "grid gap-12 lg:grid-cols-12 lg:items-end" : ""}`}>
          <div className={aside ? "lg:col-span-7" : "max-w-4xl"}>
            {kicker && <p className="mb-5 text-[0.95rem] text-body">{kicker}</p>}
            <h1 className="t-display lg:text-[5rem]">{title}</h1>
            {intro && <div className="t-lead mt-7 max-w-2xl">{intro}</div>}
            {children}
          </div>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </div>
    </header>
  );
}

export function SectionHeading({
  title,
  intro,
  dark = false,
  className = "",
}: {
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <h2 className={`t-h2 ${dark ? "text-white" : ""}`}>{title}</h2>
      {intro && <p className={`t-body mt-4 ${dark ? "!text-white/70" : ""}`}>{intro}</p>}
    </div>
  );
}

/** Lien texte en liste (zones, communes) */
export function InlineLinks({ links, className = "" }: { links: { href?: string; label: string }[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-5 gap-y-1 leading-loose ${className}`}>
      {links.map((l) => (
        <li key={l.label} className="whitespace-nowrap">
          {l.href ? (
            <Link href={l.href} className="hover:underline">
              {l.label}
            </Link>
          ) : (
            <span className="text-muted">{l.label}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
