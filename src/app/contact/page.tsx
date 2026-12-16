import type { Metadata } from "next";
import { QuoteForm } from "@/components/QuoteForm";
import { ContactCard } from "@/components/sections";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact et devis gratuit – Électricien Toulouse | E-CONNEX",
  description:
    "Demandez un devis gratuit à E-CONNEX, électricien à Toulouse : formulaire en ligne, téléphone 07 60 78 14 16 ou e-mail. Réponse rapide aux heures d'ouverture.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Contact", href: "/contact/" }]}
        eyebrow="Contact et devis"
        title="Parlons de votre projet."
        intro="Quelques informations suffisent : nous vous rappelons pour préciser le besoin et, si nécessaire, fixer une visite. Le devis est gratuit et sans engagement."
      />
      <section className="py-16 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <QuoteForm />
          </div>
          <div className="lg:col-span-5">
            <ContactCard />
            <div className="mt-6 border border-line bg-white p-6 text-[0.95rem] leading-relaxed text-muted">
              <p className="font-semibold text-ink">Une urgence ?</p>
              <p className="mt-2">
                En cas d&apos;odeur de brûlé, de fumée ou d&apos;étincelles, coupez le disjoncteur général si vous pouvez le faire sans danger. En cas d&apos;incendie, appelez le 18 ou le 112.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
