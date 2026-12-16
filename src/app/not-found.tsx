import Link from "next/link";
import { SERVICES } from "@/content/services";
import { ArrowRight } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="bg-white">
      <div className="container-site py-24 sm:py-32">
        <p className="label text-muted">Erreur 404</p>
        <h1 className="t-display mt-6 max-w-3xl">Cette page n&apos;existe pas ou a été déplacée</h1>
        <p className="t-lead mt-6 max-w-xl">Voici les pages les plus consultées :</p>
        <ul className="mt-10 grid max-w-3xl border-t border-line sm:grid-cols-2 sm:gap-x-8">
          {[{ href: "/", label: "Accueil" }, ...SERVICES.slice(0, 5).map((s) => ({ href: `/${s.slug}/`, label: s.shortName })), { href: "/contact/", label: "Contact et devis" }].map((l) => (
            <li key={l.href} className="border-b border-line">
              <Link href={l.href} className="flex items-center justify-between py-4 font-medium hover:underline">
                {l.label}
                <ArrowRight />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
