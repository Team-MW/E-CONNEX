"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";
import { PhoneIcon } from "./ui";

/** Barre d'actions mobile : s'efface quand le formulaire ou le pied de page sont à l'écran (elle masquerait « Envoyer »). */
export function MobileActionBar() {
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const targets = document.querySelectorAll("#contact, footer, [data-hide-action-bar]");
    const visible = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target);
          else visible.delete(e.target);
        }
        setHidden(visible.size > 0);
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [pathname]);

  return (
    <div
      data-hidden={hidden || undefined}
      inert={hidden}
      className="action-bar fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 bg-night pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <a href={SITE.phoneHref} className="flex h-14 items-center justify-center gap-2 font-semibold text-white">
        <PhoneIcon />
        Appeler
      </a>
      <Link href="/contact/" className="flex h-14 items-center justify-center border-l border-white/25 bg-signal font-semibold text-night shadow-neon">
        Devis gratuit
      </Link>
    </div>
  );
}
