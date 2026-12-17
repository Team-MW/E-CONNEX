import Image from "next/image";
import { LogoLink } from "./LogoLink";

/**
 * Logo E-CONNEX complet (marque + nom + mention), texte vectorisé.
 * Fichiers générés par logo-e-connex/source/generer-logo.py : ne pas éditer à la main.
 */
export function Logo({ dark = false, className = "h-10 w-auto sm:h-11" }: { dark?: boolean; className?: string }) {
  return (
    <LogoLink className="inline-flex shrink-0 items-center" label="E-CONNEX, électricien à Toulouse : retour à l’accueil">
      <Image
        src={dark ? "/images/logo-e-connex-blanc.svg" : "/images/logo-e-connex.svg"}
        alt=""
        width={801}
        height={200}
        unoptimized
        loading="eager"
        className={className}
      />
    </LogoLink>
  );
}
