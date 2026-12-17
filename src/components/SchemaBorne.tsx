/** Schéma de raccordement d'une borne : compteur → tableau (protection dédiée) → ligne dédiée → borne. */
export function SchemaBorne({ className = "", legend = false }: { className?: string; legend?: boolean }) {
  const box = { fill: "#16223a", stroke: "currentColor", strokeWidth: 1.5 } as const;
  const t = "font-mono uppercase";
  const txt = { fill: "currentColor", letterSpacing: "0.06em" } as const;
  const svg = (
    <svg
      viewBox="0 28 640 212"
      role="img"
      className={className}
      aria-label="Schéma de raccordement : compteur, tableau électrique avec protection dédiée, ligne dédiée, borne de recharge au garage"
    >
      <rect x="8" y="80" width="104" height="80" {...box} />
      <rect x="30" y="100" width="60" height="22" fill="none" stroke="currentColor" strokeWidth="1" />
      <text x="60" y="185" textAnchor="middle" fontSize="13" className={t} {...txt}>
        Compteur
      </text>
      <path d="M112 120h64" stroke="currentColor" strokeWidth="1.5" />

      <rect x="176" y="40" width="148" height="160" {...box} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={194 + i * 16} y="96" width="12" height="48" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
      ))}
      <rect x="276" y="96" width="32" height="48" fill="#2ad4ff" stroke="#2ad4ff" strokeWidth="1.5" style={{ filter: "drop-shadow(0 0 6px rgb(42 212 255 / 0.8))" }} />
      <text x="250" y="70" textAnchor="middle" fontSize="12" className={t} {...txt}>
        Protection dédiée
      </text>
      <text x="250" y="225" textAnchor="middle" fontSize="13" className={t} {...txt}>
        Tableau
      </text>

      {/* Ligne dédiée : phase (marron), neutre (bleu), terre (vert-jaune) */}
      <path d="M308 108h220" stroke="#7b4a2b" strokeWidth="2.5" />
      <path d="M308 120h220" stroke="#2f6db5" strokeWidth="2.5" />
      <path d="M308 132h220" stroke="#3a8a3a" strokeWidth="2.5" />
      <path d="M308 132h220" stroke="#f2c500" strokeWidth="2.5" strokeDasharray="8 8" />
      <text x="418" y="96" textAnchor="middle" fontSize="12" className={t} {...txt}>
        Ligne dédiée
      </text>

      <rect x="528" y="60" width="96" height="120" rx="8" {...box} />
      <circle cx="576" cy="100" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M560 140h32" stroke="currentColor" strokeWidth="1.5" />
      <text x="576" y="205" textAnchor="middle" fontSize="13" className={t} {...txt}>
        Borne
      </text>
    </svg>
  );
  if (!legend) return svg;
  return (
    <>
      {svg}
      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-5 text-[0.9rem] text-body">
        {[
          ["#7b4a2b", "Phase"],
          ["#2f6db5", "Neutre"],
          ["repeating-linear-gradient(90deg,#3a8a3a 0 6px,#f2c500 6px 12px)", "Terre"],
        ].map(([c, l]) => (
          <li key={l} className="flex items-center gap-2">
            <span aria-hidden="true" className="inline-block h-[3px] w-6" style={{ background: c }} />
            {l}
          </li>
        ))}
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="inline-block size-3 bg-signal shadow-neon-sm" />
          Protection propre à la borne
        </li>
      </ul>
    </>
  );
}
