import type { Metadata } from "next";
import { FAQ_GROUPS } from "@/content/faq";
import { faqSchema } from "@/lib/schema";
import { CtaBand, FaqList } from "@/components/sections";
import { JsonLd, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "FAQ électricité – Devis, normes, Consuel, bornes | E-CONNEX Toulouse",
  description:
    "Toutes les réponses sur nos devis, la norme NF C 15-100, l'attestation Consuel, les bornes de recharge, notre zone d'intervention et nos horaires.",
  alternates: { canonical: "/faq/" },
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema(FAQ_GROUPS.flatMap((g) => g.items))} />
      <PageHeader
        crumbs={[{ name: "FAQ", href: "/faq/" }]}
        eyebrow="Questions fréquentes"
        title="Des réponses claires, avant même le devis."
        intro="Vous ne trouvez pas votre question ? Appelez-nous : on vous répond simplement."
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
                <h2 className="h-section mb-6 text-3xl sm:text-4xl">{g.title}</h2>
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
