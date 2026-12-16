import Link from "next/link";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/content/services";
import { CITIES } from "@/content/cities";
import { Logo } from "./Logo";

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

export function Footer() {
  const cities = FOOTER_CITIES.map((s) => CITIES.find((c) => c.slug === s)!);

  return (
    <footer className="bg-ink text-white/70 pb-20 md:pb-0">
      <div className="container-site grid gap-12 py-16 sm:py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo dark />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed">
            Entreprise d&apos;électricité générale du bâtiment, domestique et tertiaire. Basée à Gratentour, au nord de Toulouse, et active en Occitanie jusqu&apos;au Béarn.
          </p>
          <div className="mt-8 space-y-2 text-[0.95rem]">
            <a href={SITE.phoneHref} className="block text-2xl font-bold text-white tabular-nums hover:text-signal">
              {SITE.phone}
            </a>
            <a href={`mailto:${SITE.email}`} className="block hover:text-white">
              {SITE.email}
            </a>
            <p>
              {SITE.address.street}, {SITE.address.postalCode} {SITE.address.city}
            </p>
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
          <div>
            <h2 className="label text-white/40">Services</h2>
            <ul className="mt-5 space-y-2.5 text-[0.95rem]">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/${s.slug}/`} className="hover:text-white">
                    {s.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="label text-white/40">Zones d&apos;intervention</h2>
            <ul className="mt-5 space-y-2.5 text-[0.95rem]">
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
            </ul>
          </div>
          <div>
            <h2 className="label text-white/40">Entreprise</h2>
            <ul className="mt-5 space-y-2.5 text-[0.95rem]">
              <li><Link href="/a-propos/" className="hover:text-white">Qui sommes-nous</Link></li>
              <li><Link href="/realisations/" className="hover:text-white">Réalisations</Link></li>
              <li><Link href="/conseils/" className="hover:text-white">Conseils</Link></li>
              <li><Link href="/faq/" className="hover:text-white">Questions fréquentes</Link></li>
              <li><Link href="/contact/" className="hover:text-white">Contact et devis</Link></li>
              <li>
                <a href={SITE.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  Laisser un avis Google
                </a>
              </li>
            </ul>
            <h2 className="label mt-10 text-white/40">Horaires</h2>
            <dl className="mt-4 space-y-1.5 text-[0.9rem]">
              {SITE.hours.map((h) => (
                <div key={h.days}>
                  <dt className="text-white/45">{h.days}</dt>
                  <dd className="tabular-nums text-white/85">{h.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="border-t border-line-dark">
        <div className="container-site flex flex-col gap-3 py-6 font-mono text-[0.7rem] uppercase tracking-[0.06em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {SITE.name} · SIRET {SITE.siret} · TVA non applicable, art. 293 B du CGI</p>
          <p className="flex gap-5">
            <Link href="/mentions-legales/" className="hover:text-white">Mentions légales</Link>
            <Link href="/mentions-legales/#confidentialite" className="hover:text-white">Confidentialité</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

/** Barre d'actions fixe sur mobile */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-ink bg-ink md:hidden">
      <a href={SITE.phoneHref} className="flex h-14 items-center justify-center gap-2 font-semibold text-white">
        Appeler
      </a>
      <Link href="/contact/" className="flex h-14 items-center justify-center bg-signal font-semibold text-ink">
        Devis gratuit
      </Link>
    </div>
  );
}
