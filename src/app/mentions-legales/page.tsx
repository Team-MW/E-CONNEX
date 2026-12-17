import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "Mentions légales et confidentialité | E-CONNEX",
  description:
    "Mentions légales du site E-CONNEX, électricien à Gratentour : éditeur, hébergement, propriété intellectuelle et traitement des données du formulaire.",
  path: "/mentions-legales/",
});

export default function LegalPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: "Mentions légales", href: "/mentions-legales/" }]} title="Mentions légales et confidentialité" />
      <div className="container-site py-16 sm:py-20">
        <article className="prose-site max-w-3xl">
          <h2>Éditeur du site</h2>
          <p>
            <strong>{SITE.name}</strong>, entreprise individuelle (EI)
            <br />
            Directeur de la publication : {SITE.owner}
            <br />
            {SITE.address.street}, {SITE.address.postalCode} {SITE.address.city}, France
            <br />
            SIRET : {SITE.siret} · {SITE.rcs}
            <br />
            TVA non applicable, article 293 B du CGI
            <br />
            Téléphone : <a href={SITE.phoneHref}>{SITE.phone}</a> · E-mail : <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>

          <h2>Hébergement</h2>
          {/* À adapter selon l'hébergeur retenu pour le nouveau site (Vercel, Netlify…). */}
          <p>
            Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis — vercel.com
          </p>

          <h2>Propriété intellectuelle</h2>
          <p>
            L’ensemble des textes, photographies, logos et éléments graphiques de ce site sont la propriété d’{SITE.name}. Toute reproduction, totale ou partielle, sans autorisation écrite préalable est interdite.
          </p>

          <h2 id="confidentialite" className="scroll-mt-28">Confidentialité et données personnelles</h2>
          <h3>Responsable du traitement</h3>
          <p>{SITE.name}, joignable à l’adresse {SITE.email}.</p>
          <h3>Données collectées</h3>
          <p>
            Uniquement les informations que vous saisissez dans le formulaire de demande de devis : nom, e-mail, téléphone, type de prestation et description du projet.
          </p>
          <h3>Finalité</h3>
          <p>Vous recontacter au sujet de votre demande et établir un devis. Ces données ne sont ni revendues ni utilisées à des fins publicitaires.</p>
          <h3>Base légale</h3>
          <p>Mesures précontractuelles prises à votre demande (article 6.1.b du RGPD) : sans ces informations, je ne peux pas vous rappeler ni établir le devis.</p>
          <h3>Destinataires</h3>
          <p>{SITE.name} et ses prestataires techniques, dans la stricte limite de leurs missions : l’hébergeur du site et JotForm, qui fournit le formulaire de devis et en conserve les réponses (compte hébergé dans l’Union européenne).</p>
          <h3>Durée de conservation</h3>
          <p>
            Trois ans après le dernier échange si aucun devis n’est signé. En cas de travaux, les documents commerciaux sont conservés pendant la durée légale.
          </p>
          <h3>Vos droits</h3>
          <p>
            Vous disposez d’un droit d’accès, de rectification, d’effacement, d’opposition et de limitation du traitement de vos données. Pour l’exercer, écrivez à <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. Vous pouvez également adresser une réclamation à la CNIL (<a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">cnil.fr</a>).
          </p>

          <h2>Cookies</h2>
          <p>
            Ce site n’utilise ni cookie publicitaire ni outil de mesure d’audience. Les polices de caractères sont hébergées sur le site lui-même. Seul le formulaire de devis, fourni par JotForm, est chargé depuis leurs serveurs, sur les pages qui l’affichent et au moment où vous arrivez à sa hauteur : JotForm peut alors déposer les cookies nécessaires à son fonctionnement.
          </p>
        </article>
      </div>
    </>
  );
}
