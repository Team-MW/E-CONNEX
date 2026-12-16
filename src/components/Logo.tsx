import Link from "next/link";

/** Marque : module de disjoncteur en position « ON ». */
export function LogoMark({ className = "size-8", dark = false }: { className?: string; dark?: boolean }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect width="32" height="32" fill={dark ? "#ffffff" : "#0e1013"} />
      <rect x="11" y="6" width="10" height="20" fill="none" stroke={dark ? "#0e1013" : "#ffffff"} strokeOpacity="0.35" strokeWidth="1.5" />
      <rect x="13" y="8" width="6" height="9" fill="#ffc31f" />
    </svg>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="E-CONNEX, retour à l'accueil">
      <LogoMark dark={dark} />
      <span className="flex flex-col leading-none">
        <span className={`text-[1.15rem] font-extrabold tracking-[-0.02em] ${dark ? "text-white" : "text-ink"}`} style={{ fontStretch: "88%" }}>
          E-CONNEX
        </span>
        <span className={`mt-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] ${dark ? "text-white/50" : "text-subtle"}`}>
          Électricité générale
        </span>
      </span>
    </Link>
  );
}
