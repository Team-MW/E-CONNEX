import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { QuoteForm } from "@/components/QuoteForm";
import { ContactCard } from "@/components/sections";
import { PageHeader } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Contact et devis gratuit : électricien à Toulouse | E-CONNEX",
  description:
    "Demande de devis gratuit pour vos travaux d'électricité à Toulouse et en Occitanie : formulaire, téléphone au 07 60 78 14 16 ou e-mail. Rappel en semaine.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Contact", href: "/contact/" }]}
        title="Contact et devis gratuit"
        intro={
          <>
            Quelques lignes suffisent : l&apos;année du logement, ce qui ne va pas, ce que vous voulez ajouter. Je vous rappelle pour en parler, et
            le devis est gratuit. Une photo de votre tableau envoyée à{" "}
            <a href={`mailto:${SITE.email}`} className="link-underline text-ink">
              {SITE.email}
            </a>{" "}
            m&apos;aide à préparer la visite.
          </>
        }
      />
      <section id="contact" className="bg-paper py-16 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="border border-line bg-white p-6 sm:p-10 lg:col-span-7">
            <QuoteForm />
          </div>
          <div className="lg:col-span-5">
            <ContactCard
              extra={
                <div className="mt-6 border-t border-line-dark pt-6 text-[0.95rem] leading-relaxed text-white/65">
                  <p className="font-semibold text-white">En dehors des horaires</p>
                  <p className="mt-2">Pas d&apos;astreinte la nuit ni le week-end.</p>
                  <p className="mt-2">
                    Plus de courant dans le quartier : dépannage Enedis,{" "}
                    <a href={SITE.enedisDepannage.href} className="link-underline whitespace-nowrap text-white">
                      {SITE.enedisDepannage.label}
                    </a>
                    .
                  </p>
                  <p className="mt-2 font-semibold text-white">
                    Odeur de brûlé ou prise qui chauffe : coupez le disjoncteur général et ne réarmez pas. En cas de feu, appelez le 18 ou le 112.
                  </p>
                </div>
              }
            />
          </div>
        </div>
      </section>
    </>
  );
}
