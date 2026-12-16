"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Ferme le menu à chaque changement de page
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="menu-mobile"
        className="flex h-10 w-10 items-center justify-center border border-line"
      >
        <span className="sr-only">{open ? "Fermer le menu" : "Ouvrir le menu"}</span>
        <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
          {open ? (
            <path d="M4 4l12 12M16 4 4 16" stroke="currentColor" strokeWidth="1.6" />
          ) : (
            <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.6" />
          )}
        </svg>
      </button>

      {open && (
        <div id="menu-mobile" className="fixed inset-x-0 top-[4.5rem] bottom-0 z-50 overflow-y-auto bg-white">
          <nav aria-label="Navigation mobile" className="container-site py-6">
            <ul className="divide-y divide-line border-y border-line">
              {NAV.map((item, i) => (
                <li key={item.href}>
                  <Link href={item.href} className="flex items-baseline justify-between py-4 text-xl font-semibold">
                    {item.label}
                    <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact/" className="flex items-baseline justify-between py-4 text-xl font-semibold">
                  Contact
                  <span className="font-mono text-xs text-subtle">{String(NAV.length + 1).padStart(2, "0")}</span>
                </Link>
              </li>
            </ul>
            <div className="mt-8 grid gap-3">
              <a href={SITE.phoneHref} className="btn-ink w-full">
                Appeler le {SITE.phone}
              </a>
              <Link href="/contact/" className="btn-signal w-full">
                Demander un devis gratuit
              </Link>
            </div>
            <dl className="mt-8 space-y-1 text-sm text-muted">
              {SITE.hours.map((h) => (
                <div key={h.days} className="flex justify-between">
                  <dt>{h.days}</dt>
                  <dd className="tabular-nums">{h.value}</dd>
                </div>
              ))}
            </dl>
          </nav>
        </div>
      )}
    </div>
  );
}
