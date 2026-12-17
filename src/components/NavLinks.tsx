"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/lib/site";
import { currentSection, type NavSections } from "@/lib/nav-current";

/** Navigation desktop : la rubrique en cours est soulignée. */
export function NavLinks({ sections }: { sections: NavSections }) {
  const active = currentSection(usePathname(), sections);
  return (
    <ul className="flex items-center gap-1">
      {NAV.map((item) => {
        const current = active === item.href;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={current ? "page" : undefined}
              className="relative whitespace-nowrap px-3 py-2 text-[0.95rem] font-medium text-steel transition-colors hover:text-ink aria-[current=page]:text-ink after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:bg-night after:transition-transform hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 aria-[current=page]:after:bg-signal aria-[current=page]:after:shadow-neon-sm"
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
