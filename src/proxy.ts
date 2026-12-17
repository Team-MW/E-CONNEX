import { NextResponse, type NextRequest } from "next/server";
import { SERVICES } from "@/content/services";
import { CITIES } from "@/content/cities";
import { GUIDES } from "@/content/guides";

/**
 * Avec Cache Components, une page dynamique inconnue est rendue en streaming :
 * elle affiche la page 404 (avec noindex) mais répond en HTTP 200.
 * On vérifie donc le slug ici, avant le rendu, pour renvoyer un vrai 404.
 */
const STATIC = new Set(["services", "zones-intervention", "realisations", "a-propos", "faq", "contact", "conseils", "mentions-legales"]);
const ROOT_SLUGS = new Set([...SERVICES.map((s) => s.slug), ...CITIES.map((c) => c.slug), ...STATIC]);
const GUIDE_SLUGS = new Set(GUIDES.map((g) => g.slug));

export function proxy(request: NextRequest) {
  const parts = request.nextUrl.pathname.split("/").filter(Boolean);

  const known =
    (parts.length === 1 && ROOT_SLUGS.has(parts[0])) ||
    (parts.length === 2 && parts[0] === "conseils" && GUIDE_SLUGS.has(parts[1]));

  if (!known) {
    // Chemin qui ne correspond à aucune route : Next sert la page 404 avec le bon statut.
    return NextResponse.rewrite(new URL("/introuvable/404/", request.url));
  }
}

export const config = {
  // Uniquement /un-segment/ et /conseils/un-segment/, hors fichiers et ressources internes.
  // Pas de "/" final dans les motifs : Next les compare au chemin sans slash final
  // (trailingSlash), et un motif terminé par "/" renvoie des pages vides en `next dev`.
  matcher: ["/((?!_next|images|api)[^/.]+)", "/conseils/([^/.]+)"],
};
