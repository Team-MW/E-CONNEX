import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { BEFORE_AFTER, photo } from "@/content/realisations";
import { BeforeAfterGallery } from "@/components/BeforeAfterGallery";
import { PhotoRows } from "@/components/PhotoRows";
import { CtaBand } from "@/components/sections";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "Réalisations avant / après : électricien à Toulouse",
  description:
    "Photos de mes chantiers d’électricité à Toulouse : comparateurs avant / après, tableaux repérés, éclairage LED encastré, façades éclairées, boutiques.",
  path: "/realisations/",
});

const GROUPS = [
  {
    id: "eclairage",
    title: "Éclairage",
    photos: ["salon-niches-eclairees", "meuble-tv-niches", "profile-led-encastre", "couloir-balisage-led"].map(photo),
  },
  {
    id: "tableaux",
    title: "Tableaux et finitions",
    photos: ["tableau-electrique-repere", "tableau-electrique-gestion-energie", "tableau-electrique-maison-neuve", "trappe-de-visite"].map(photo),
  },
  {
    id: "exterieur",
    title: "Extérieur et commerce",
    photos: ["facade-eclairage-nuit", "maison-neuve-eclairage-exterieur", "boutique-eclairage"].map(photo),
  },
];

export default function RealisationsPage() {
  const index = [{ id: "avant-apres", title: `Avant / après (${BEFORE_AFTER.length})` }, ...GROUPS];
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Réalisations", href: "/realisations/" }]}
        title="Mes chantiers, en photos"
        intro="Toutes les photos de cette page viennent de mes chantiers. Faites glisser les comparateurs pour voir l’avant et l’après."
      >
        <nav aria-label="Sur cette page" className="mt-10">
          <p className="leading-loose">
            {index.map((g, i) => (
              <span key={g.id}>
                {i > 0 && <span aria-hidden="true" className="px-2 text-subtle">·</span>}
                <a href={`#${g.id}`} className="link-underline font-medium">
                  {g.title}
                </a>
              </span>
            ))}
          </p>
        </nav>
      </PageHeader>

      <section id="avant-apres" className="scroll-mt-24 bg-paper py-20 sm:py-28">
        <div className="container-site">
          <h2 className="t-h2">Avant / après</h2>
          <div className="mt-10">
            <BeforeAfterGallery items={BEFORE_AFTER} showText />
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-20 sm:py-28">
        <div className="container-site">
          <PhotoRows groups={GROUPS} />
        </div>
      </section>

      <CtaBand title="Vous avez un chantier du même genre ?" />
    </>
  );
}
