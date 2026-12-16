import Link from "next/link";
import type { ReactNode } from "react";
import { SITE } from "@/lib/site";
import { breadcrumbSchema, type Crumb } from "@/lib/schema";

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // Contenu généré par nos soins : on échappe "<" pour éviter toute fermeture de balise.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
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

export function Check({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="m2.5 8.5 3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
    </svg>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`label flex items-center gap-2.5 text-muted ${className}`}>
      <span aria-hidden="true" className="inline-block h-2 w-2 bg-signal" />
      {children}
    </p>
  );
}

export function CallButton({ variant = "signal", label }: { variant?: "signal" | "ink" | "outline" | "outline-light"; label?: string }) {
  return (
    <a href={SITE.phoneHref} className={`btn-${variant}`}>
      <PhoneIcon />
      {label ?? SITE.phone}
    </a>
  );
}

export function QuoteButton({ variant = "ink", children = "Demander un devis gratuit" }: { variant?: "signal" | "ink" | "outline" | "outline-light"; children?: ReactNode }) {
  return (
    <Link href="/contact/" className={`btn-${variant}`}>
      {children}
      <ArrowRight />
    </Link>
  );
}

export function Breadcrumbs({ crumbs, dark = false }: { crumbs: Crumb[]; dark?: boolean }) {
  const all = [{ name: "Accueil", href: "/" }, ...crumbs];
  return (
    <>
      <JsonLd data={breadcrumbSchema(all)} />
      <nav aria-label="Fil d'Ariane" className={`label ${dark ? "text-white/50" : "text-subtle"}`}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {all.map((c, i) => (
            <li key={c.href} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i === all.length - 1 ? (
                <span aria-current="page" className={dark ? "text-white/80" : "text-ink"}>
                  {c.name}
                </span>
              ) : (
                <Link href={c.href} className={dark ? "hover:text-white" : "hover:text-ink"}>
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
  eyebrow,
  title,
  intro,
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="border-b border-line bg-white">
      <div className="container-site pt-8 pb-14 sm:pt-10 sm:pb-20">
        <Breadcrumbs crumbs={crumbs} />
        <div className="mt-12 max-w-4xl sm:mt-16">
          {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
          <h1 className="h-display text-[2.6rem] sm:text-6xl lg:text-[4.5rem] text-balance">{title}</h1>
          {intro && <div className="mt-7 max-w-2xl text-lg leading-relaxed text-muted text-pretty">{intro}</div>}
          {children}
        </div>
      </div>
    </header>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  dark = false,
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow && <Eyebrow className={`mb-4 ${dark ? "text-white/55" : ""}`}>{eyebrow}</Eyebrow>}
      <h2 className={`h-section text-3xl sm:text-[2.75rem] text-balance ${dark ? "text-white" : ""}`}>{title}</h2>
      {intro && <p className={`mt-5 text-lg leading-relaxed text-pretty ${dark ? "text-white/65" : "text-muted"}`}>{intro}</p>}
    </div>
  );
}
