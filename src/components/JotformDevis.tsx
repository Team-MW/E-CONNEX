"use client";

import Link from "next/link";
import Script from "next/script";

/**
 * Formulaire de devis JotForm, intégré en iframe.
 * Le script officiel de JotForm ajuste la hauteur de l'iframe à son contenu
 * (étapes, messages d'erreur, page de remerciement).
 * Le style du formulaire se règle dans JotForm (CSS injecté : jotform-e-connex.css).
 */
const FORM_ID = "263504536444356";
const FORM_URL = `https://form.jotform.com/${FORM_ID}`;
const IFRAME_ID = `JotFormIFrame-${FORM_ID}`;

declare global {
  interface Window {
    jotformEmbedHandler?: (selector: string, base: string) => void;
  }
}

export function JotformDevis() {
  return (
    <div>
      <iframe
        id={IFRAME_ID}
        title="Formulaire de demande de devis E-CONNEX"
        src={FORM_URL}
        loading="lazy"
        allow="geolocation; microphone; camera; fullscreen"
        scrolling="no"
        style={{ height: 720 }}
        className="block w-full border-0 bg-transparent"
      />
      <Script
        id="jotform-embed-handler"
        src="https://cdn.jotfor.ms/s/umd/latest/for-form-embed-handler.js"
        strategy="lazyOnload"
        onReady={() => window.jotformEmbedHandler?.(`iframe[id='${IFRAME_ID}']`, "https://form.jotform.com/")}
      />
      <p className="mt-4 max-w-xl text-[0.85rem] leading-relaxed text-muted">
        Vos coordonnées servent uniquement à vous recontacter au sujet de votre demande. Voir la{" "}
        <Link href="/mentions-legales/#confidentialite" className="link-underline">
          politique de confidentialité
        </Link>
        . Le formulaire ne s’affiche pas ?{" "}
        <a href={FORM_URL} target="_blank" rel="noopener noreferrer" className="link-underline whitespace-nowrap">
          Ouvrir le formulaire
        </a>
        .
      </p>
    </div>
  );
}
