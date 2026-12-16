import Link from "next/link";
import { SERVICES } from "@/content/services";
import { ArrowRight } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="bg-white">
      <div className="container-site py-24 sm:py-32">
        <p className="label text-subtle">Erreur 404 · circuit introuvable</p>
        <h1 className="h-display mt-6 max-w-3xl text-5xl sm:text-7xl">Cette page n&apos;est plus sous tension.</h1>
        <p className="mt-6 max-w-xl text-lg text-muted">Elle a peut-être été déplacée. Voici les pages les plus consultées :</p>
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
