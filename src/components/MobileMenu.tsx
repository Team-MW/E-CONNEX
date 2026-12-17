"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { NAV, SITE } from "@/lib/site";
import { currentSection, type NavSections } from "@/lib/nav-current";
import { PhoneIcon } from "./ui";

/**
 * Menu mobile. Le panneau est rendu dans <body> (portail) : le header a un backdrop-filter,
 * qui ferait sinon du header le repère des éléments en position fixe.
 */
export function MobileMenu({ sections }: { sections: NavSections }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Ferme le menu à chaque changement de page
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    // Le reste de la page devient inerte : le focus reste dans le menu.
    const behind = Array.from(document.querySelectorAll<HTMLElement>("main, footer, .action-bar"));
    behind.forEach((el) => (el.inert = true));
    panel.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1280px)");
    const onResize = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      root.style.overflow = "";
      behind.forEach((el) => (el.inert = false));
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);
  const links = [...NAV, { href: "/contact/", label: "Contact" }];

  return (
    <div className="xl:hidden">
      <button
        ref={button}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="menu-mobile"
        className={`grid size-10 place-items-center border transition-colors ${open ? "border-ink bg-night text-white" : "border-line"}`}
      >
        <span className="sr-only">{open ? "Fermer le menu" : "Ouvrir le menu"}</span>
        <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
          {open ? (
            <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.6" />
          ) : (
            <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.6" />
          )}
        </svg>
      </button>

      {open &&
        createPortal(
          <div
            ref={panel}
            id="menu-mobile"
            className="menu-panel fixed inset-x-0 top-[4.5rem] bottom-0 z-[45] flex flex-col overflow-y-auto overscroll-contain border-t border-line bg-surface xl:hidden"
          >
            <nav aria-label="Navigation mobile" className="container-site flex-1 py-4">
              <ul className="divide-y divide-line">
                {links.map((item) => {
                  const current = currentSection(pathname, sections) === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={close}
                        aria-current={current ? "page" : undefined}
                        className="flex items-center justify-between py-4 text-[1.35rem] font-semibold tracking-[-0.01em] aria-[current=page]:text-ink"
                      >
                        <span className="flex items-center gap-3">
                          {current && <span aria-hidden="true" className="size-2 bg-signal ring-1 ring-white/70" />}
                          {item.label}
                        </span>
                        <svg viewBox="0 0 16 16" className="size-4 text-subtle" aria-hidden="true">
                          <path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                        </svg>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="container-site border-t border-line bg-paper py-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
              <div className="grid gap-3 sm:grid-cols-2">
                <a href={SITE.phoneHref} className="btn-signal w-full" onClick={close}>
                  <PhoneIcon />
                  Appeler le {SITE.phone}
                </a>
                <Link href="/contact/" className="btn-ink w-full" onClick={close}>
                  Demander un devis gratuit
                </Link>
              </div>
              <dl className="mt-5 space-y-1 text-[0.9rem] text-muted">
                {SITE.hours.map((h) => (
                  <div key={h.days} className="flex justify-between">
                    <dt>{h.days}</dt>
                    <dd className="font-mono text-[0.82rem] tabular-nums">{h.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
