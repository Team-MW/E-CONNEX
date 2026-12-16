import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { FAQ_GROUPS } from "@/content/faq";
import { faqSchema } from "@/lib/schema";
import { CtaBand, FaqList } from "@/components/sections";
import { JsonLd, PageHeader } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "FAQ électricien : devis, normes, Consuel, bornes | E-CONNEX",
  description:
    "Réponses d’un électricien de Toulouse : devis, norme NF C 15-100, attestation Consuel, bornes de recharge, zone d’intervention et horaires.",
  path: "/faq/",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema(FAQ_GROUPS.flatMap((g) => g.items))} />
      <PageHeader
        crumbs={[{ name: "FAQ", href: "/faq/" }]}
        title="Questions fréquentes"
        intro="Devis, normes, Consuel, bornes, secteur d’intervention. Votre question n’y est pas ? Appelez-moi au 07 60 78 14 16."
      />

      <section className="py-20 sm:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <nav aria-label="Thèmes" className="lg:col-span-3">
            <ul className="sticky top-28 space-y-1 border-l border-line">
              {FAQ_GROUPS.map((g) => (
                <li key={g.id}>
                  <a href={`#${g.id}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-[0.95rem] text-muted hover:border-ink hover:text-ink">
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-20 lg:col-span-9">
            {FAQ_GROUPS.map((g) => (
              <section key={g.id} id={g.id} className="scroll-mt-28">
                <h2 className="t-h2 mb-6">{g.title}</h2>
                <FaqList items={g.items} />
              </section>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
