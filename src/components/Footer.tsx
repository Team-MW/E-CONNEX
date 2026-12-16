import Link from "next/link";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/content/services";
import { CITIES } from "@/content/cities";
import Image from "next/image";
import { LogoLink } from "./LogoLink";

const FOOTER_CITIES = [
  "electricien-toulouse",
  "electricien-gratentour",
  "electricien-castelginest",
  "electricien-blagnac",
  "electricien-colomiers",
  "electricien-tournefeuille",
  "electricien-montauban",
  "electricien-albi",
  "electricien-carcassonne",
  "electricien-pau",
];

/** Liste repliable sur mobile, toujours présente dans le HTML (liens internes). */
function FooterList({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group border-b border-line-dark md:border-0" open>
      <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[0.9rem] font-semibold text-white/80 md:pointer-events-none md:py-0 md:text-white/50">
        {title}
        <span aria-hidden="true" className="text-white/40 transition-transform group-open:rotate-45 md:hidden">
          +
        </span>
      </summary>
      <ul className="space-y-2.5 pb-5 text-[0.95rem] md:mt-5 md:pb-0">{children}</ul>
    </details>
  );
}

export function Footer() {
  const cities = FOOTER_CITIES.map((s) => CITIES.find((c) => c.slug === s)!);

  return (
    <footer className="bg-ink text-white/70">
      <div className="container-site border-b border-line-dark pt-16 pb-12 sm:pt-20">
        <p className="text-[0.95rem] text-white/50">Du lundi au vendredi, en direct</p>
        <a
          href={SITE.phoneHref}
          className="t-display mt-3 block whitespace-nowrap !text-[clamp(2.6rem,1rem+7.5vw,8.5rem)] text-white tabular-nums transition-colors hover:text-signal"
        >
          {SITE.phone}
        </a>
      </div>
      <div className="container-site grid gap-12 py-14 sm:py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <LogoLink className="inline-block" label="E-CONNEX, retour à l’accueil">
            <Image src="/images/logo-e-connex-blanc.svg" alt="" width={814} height={200} unoptimized className="h-12 w-auto sm:h-14" />
          </LogoLink>
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed">
            Électricité générale du bâtiment, domestique et tertiaire. Installé à Gratentour, au nord de Toulouse. Dépannage autour de Toulouse, chantiers jusqu’à Pau.
          </p>
          <div className="mt-8 space-y-2 text-[0.95rem]">
            <a href={`mailto:${SITE.email}`} className="block hover:text-white">
              {SITE.email}
            </a>
            <p>
              {SITE.address.street}, {SITE.address.postalCode} {SITE.address.city}
            </p>
          </div>
          <dl className="mt-8 space-y-1 text-[0.9rem]">
            {SITE.hours.map((h) => (
              <div key={h.days} className="flex gap-3">
                <dt className="w-36 text-white/45">{h.days}</dt>
                <dd className="font-mono text-[0.82rem] tabular-nums text-white/85">{h.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid md:grid-cols-3 md:gap-10 lg:col-span-8">
          <FooterList title="Services">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/${s.slug}/`} className="hover:text-white">
                  {s.shortName}
                </Link>
              </li>
            ))}
          </FooterList>
          <FooterList title="Zones d’intervention">
            {cities.map((c) => (
              <li key={c.slug}>
                <Link href={`/${c.slug}/`} className="hover:text-white">
                  Électricien {c.prep}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/zones-intervention/" className="text-white hover:text-signal">
                Toutes les communes →
              </Link>
            </li>
          </FooterList>
          <FooterList title="E-CONNEX">
            <li><Link href="/a-propos/" className="hover:text-white">Qui suis-je</Link></li>
            <li><Link href="/realisations/" className="hover:text-white">Réalisations</Link></li>
            <li><Link href="/conseils/" className="hover:text-white">Conseils</Link></li>
            <li><Link href="/faq/" className="hover:text-white">Questions fréquentes</Link></li>
            <li><Link href="/contact/" className="hover:text-white">Contact et devis</Link></li>
            {SITE.googleMapsUrl && (
              <li>
                <a href={SITE.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  Lire les avis Google ↗
                </a>
              </li>
            )}
            <li>
              <a href={SITE.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Laisser un avis Google ↗
              </a>
            </li>
          </FooterList>
        </div>
      </div>

      <div className="border-t border-line-dark">
        <div className="container-site flex flex-col gap-3 py-6 font-mono text-[0.72rem] uppercase tracking-[0.06em] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © E-CONNEX (EI) · SIRET {SITE.siret} ·{" "}
            <a href={SITE.siretCheckUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Vérifier ↗
            </a>{" "}
            · {SITE.address.city} ({SITE.address.postalCode})
          </p>
          <p className="flex gap-5">
            <Link href="/mentions-legales/" className="hover:text-white">Mentions légales</Link>
            <Link href="/mentions-legales/#confidentialite" className="hover:text-white">Confidentialité</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
