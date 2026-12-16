"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Lien vers l'accueil. Déjà sur l'accueil : remonte en haut de la page (première section). */
export function LogoLink({ className, label, children }: { className?: string; label: string; children: ReactNode }) {
  const pathname = usePathname();
  return (
    <Link
      href="/"
      scroll
      aria-label={label}
      className={className}
      onClick={(e) => {
        if (pathname !== "/") return;
        e.preventDefault();
        if (window.location.hash) history.replaceState(null, "", "/");
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        document.getElementById("contenu")?.focus({ preventScroll: true });
      }}
    >
      {children}
    </Link>
  );
}
