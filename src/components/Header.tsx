import Link from "next/link";
import { NAV, SITE } from "@/lib/site";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { PhoneIcon } from "./ui";

export function Header() {
  return (
    <>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-signal focus:px-4 focus:py-2 focus:font-semibold">
        Aller au contenu
      </a>

      <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="container-site flex h-[4.5rem] items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Navigation principale" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="whitespace-nowrap px-3 py-2 text-[0.95rem] font-medium text-steel hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href={SITE.phoneHref} className="hidden items-center gap-2 whitespace-nowrap px-3 py-2 text-[0.95rem] font-semibold tabular-nums sm:flex">
              <PhoneIcon />
              {SITE.phone}
            </a>
            <a href={SITE.phoneHref} aria-label={`Appeler le ${SITE.phone}`} className="grid size-10 place-items-center border border-line sm:hidden">
              <PhoneIcon />
            </a>
            <Link href="/contact/" className="btn-signal hidden h-10 px-4 text-sm md:inline-flex">
              Devis gratuit
            </Link>
            <MobileMenu />
          </div>
        </div>
      </header>
    </>
  );
}
