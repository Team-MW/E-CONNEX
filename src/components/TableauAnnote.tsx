import Image from "next/image";
import { blurProps } from "@/content/blur";
import Link from "next/link";

// Lecture de la photo : à faire valider par le dirigeant avant mise en ligne
// (calibres 63 A / 40 A, repérage, rail libre).
const REPERES = [
  { n: 1, x: 50, y: 9, title: "Barrette de terre", text: "Chaque conducteur vert-jaune serré sur sa propre borne." },
  { n: 2, x: 25, y: 25, title: "Un différentiel 30 mA en tête de rangée", text: "63 A sur la première rangée, 40 A sur les suivantes : chaque groupe de circuits a sa protection." },
  { n: 3, x: 44, y: 40, title: "Repérage au marqueur", text: "Chaque disjoncteur porte le nom de son circuit : PC, VMC, JOUR, NUIT, L.V…" },
  { n: 4, x: 67, y: 43, title: "Une colonne repérée par pièce", text: "SAM, SALON, EXT, CH1, CH2, COULOIR : chaque module dit quelle pièce il dessert." },
  { n: 5, x: 70, y: 77, title: "De la place en réserve", text: "Un rail laissé libre pour ajouter un circuit plus tard sans changer de tableau." },
];

export function TableauAnnote({ heading = true }: { heading?: boolean }) {
  return (
    <div className="ta grid gap-10 md:grid-cols-12 md:items-start lg:items-center lg:gap-12">
      <figure className="relative aspect-[3/4] overflow-hidden bg-graphite md:sticky md:top-24 md:col-span-6 lg:relative lg:top-auto lg:col-span-7">
        <Image
          src="/images/realisations/tableau-electrique-repere.webp"
          fill
          sizes="(min-width: 1024px) 46rem, 100vw"
          alt="Tableau électrique Legrand dont chaque disjoncteur est étiqueté à la main par circuit et par pièce"
          className="object-cover" {...blurProps("/images/realisations/tableau-electrique-repere.webp")} />
        {REPERES.map((r) => (
          <a
            key={r.n}
            href={`#repere-${r.n}`}
            data-n={r.n}
            className="ta-pin"
            style={{ left: `${r.x}%`, top: `${r.y}%` }}
            aria-label={`Repère ${r.n} : ${r.title}`}
          >
            {r.n}
          </a>
        ))}
      </figure>
      <div className="md:col-span-6 lg:col-span-5">
        {heading && (
          <>
            <h2 className="t-loud">Un tableau qu’on sait lire</h2>
            <p className="t-lead mt-6">
              Le jour où un disjoncteur saute, vous devez savoir lequel, et ce qu’il coupe. Voici l’un de mes tableaux, photographié avant la pose du capot.
            </p>
          </>
        )}
        <ol className="mt-8 border-t border-line">
          {REPERES.map((r) => (
            <li key={r.n} id={`repere-${r.n}`} data-n={r.n} className="ta-item grid grid-cols-[2.25rem_1fr] gap-3 border-b border-line py-4">
              <span className="label pt-1 text-ink">{String(r.n).padStart(2, "0")}</span>
              <span>
                <span className="block font-semibold">{r.title}</span>
                <span className="t-body mt-1 block">{r.text}</span>
              </span>
            </li>
          ))}
        </ol>
        <Link href="/tableau-electrique-toulouse/" className="link-underline mt-8 inline-block font-semibold">
          Remplacement de tableau électrique
        </Link>
      </div>
    </div>
  );
}
