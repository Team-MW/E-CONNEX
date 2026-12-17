"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/**
 * Maison la nuit : un interrupteur (le module de disjoncteur du logo) allume
 * les circuits les uns après les autres, comme au tableau.
 * S'allume toute seule la première fois qu'elle apparaît à l'écran.
 */

const CIRCUITS = [
  { id: "c1", label: "Spots en sous-face de toit", delay: 0 },
  { id: "c2", label: "Pièces de vie", delay: 220 },
  { id: "c3", label: "Chambres, à l’étage", delay: 440 },
  { id: "c4", label: "Appliques de façade", delay: 660 },
  { id: "c5", label: "Allée et jardin", delay: 880 },
] as const;

type CircuitId = (typeof CIRCUITS)[number]["id"];
const delayOf = (id: CircuitId) => ({ "--d": `${CIRCUITS.find((c) => c.id === id)!.delay}ms` }) as CSSProperties;

const STARS: [number, number, number][] = [
  [118, 168, 0.6], [176, 232, 0.35], [214, 176, 0.5], [262, 196, 0.3], [318, 164, 0.55], [392, 186, 0.35], [448, 160, 0.45],
  [506, 198, 0.3], [574, 170, 0.5], [632, 236, 0.3], [668, 182, 0.45], [724, 290, 0.25], [770, 214, 0.4], [948, 176, 0.5],
  [962, 268, 0.3], [902, 296, 0.25], [140, 300, 0.25], [810, 166, 0.35],
];

export function MaisonLumiere() {
  const [on, setOn] = useState(false);
  const touched = useRef(false);
  const figRef = useRef<HTMLElement>(null);

  // Première apparition à l'écran : on allume, sauf si le visiteur a déjà joué avec l'interrupteur.
  useEffect(() => {
    const el = figRef.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        timer = setTimeout(() => {
          if (!touched.current) setOn(true);
        }, 700);
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, []);

  const toggle = () => {
    touched.current = true;
    setOn((v) => !v);
  };

  return (
    <div
      data-on={on}
      className="maison grid gap-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-10"
    >
      <div className="lg:col-span-4 lg:row-start-1">
        <p className="label flex items-center gap-3 text-white/60">
          <span aria-hidden="true" className="inline-block h-3 w-2 bg-signal ring-1 ring-white/70" />
          Éclairage intérieur et extérieur
        </p>
        <h2 id="lumiere-titre" className="t-h2 mt-5">
          Donnez vie à votre maison
        </h2>
        <p className="mt-5 max-w-[30rem] text-[1.05rem] leading-relaxed text-white/70">
          Spots en sous-face de toit, appliques, pièces de vie, allée du jardin : chaque circuit a son disjoncteur et son repère au tableau. Essayez l’interrupteur.
        </p>
      </div>

      <figure ref={figRef} className="lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1 lg:self-center">
        <div className="border border-line-dark">
          <HouseSvg on={on} />
        </div>
        <figcaption className="label mt-3 flex justify-between gap-4 text-white/45">
          <span>Illustration · maison type</span>
          <span aria-live="polite">{on ? "Éclairage allumé" : "Éclairage éteint"}</span>
        </figcaption>
      </figure>

      <div className="lg:col-span-4 lg:row-start-2 lg:self-start">
        <button
          type="button"
          onClick={toggle}
          aria-pressed={on}
          className="group flex items-center gap-5 text-left outline-offset-4"
        >
          {/* Module de disjoncteur : manette en haut = allumé */}
          <span aria-hidden="true" className="relative block h-28 w-[4.5rem] shrink-0 border border-line-dark bg-graphite">
            <span className="absolute inset-x-[0.9rem] inset-y-3 border-2 border-[#626466]" />
            <span
              className={`absolute left-[1.4rem] right-[1.4rem] h-9 transition-[top,background-color,box-shadow] duration-300 ease-out motion-reduce:transition-none ${
                on ? "top-[1.1rem] bg-white shadow-[0_0_22px_rgba(255,255,255,0.45)]" : "top-[3.6rem] bg-[#8a909a] group-hover:bg-[#a3a9b2]"
              }`}
            />
            <span className="absolute -right-5 top-2 font-mono text-[0.7rem] text-white/45">I</span>
            <span className="absolute -right-5 bottom-2 font-mono text-[0.7rem] text-white/45">O</span>
          </span>
          <span className="pl-3">
            <span className="label block text-white/50">Interrupteur général</span>
            <span className="mt-1 block text-[1.35rem] font-semibold tracking-[-0.01em]">{on ? "Éteindre la maison" : "Allumer la maison"}</span>
          </span>
        </button>

        <ol className="mt-8 border-t border-line-dark">
          {CIRCUITS.map((c, i) => (
            <li key={c.id} className="flex items-center gap-4 border-b border-line-dark py-3 text-[0.95rem]">
              <span data-led style={delayOf(c.id)} aria-hidden="true" className="size-2.5 shrink-0" />
              <span className="label w-7 text-white/45">C{i + 1}</span>
              <span className="text-white/80">{c.label}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function HouseSvg({ on }: { on: boolean }) {
  const mainSpots = [286, 406, 526];
  const wingSpots = [604, 682, 760];
  const bollards: [number, number][] = [
    [486, 536],
    [556, 536],
    [470, 578],
    [576, 578],
  ];

  return (
    <svg
      viewBox="100 150 880 450"
      role="img"
      aria-label={`Illustration d’une maison la nuit, éclairage ${on ? "allumé" : "éteint"}`}
      className="block h-auto w-full"
    >
      <defs>
        <linearGradient id="ml-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#07090c" />
          <stop offset="0.65" stopColor="#111925" />
          <stop offset="1" stopColor="#1c2635" />
        </linearGradient>
        <linearGradient id="ml-win" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe6a8" />
          <stop offset="1" stopColor="#efa846" />
        </linearGradient>
        <radialGradient id="ml-scallop" cx="0.5" cy="0.1" r="0.9">
          <stop offset="0" stopColor="#fff0c8" stopOpacity="0.9" />
          <stop offset="0.35" stopColor="#ffcf73" stopOpacity="0.38" />
          <stop offset="1" stopColor="#ffcf73" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ml-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffc861" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ffc861" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ml-beam-down" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff1c9" stopOpacity="0.7" />
          <stop offset="1" stopColor="#fff1c9" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ml-beam-up" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#fff1c9" stopOpacity="0.7" />
          <stop offset="1" stopColor="#fff1c9" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ml-spill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffc861" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ffc861" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ml-tree-up" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.55" />
          <stop offset="0.6" stopColor="#ffd98a" stopOpacity="0.08" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </linearGradient>
        <clipPath id="ml-walls">
          <rect x="250" y="232" width="310" height="268" />
          <rect x="560" y="362" width="240" height="138" />
        </clipPath>
        <mask id="ml-moon">
          <rect width="1000" height="600" fill="white" />
          <circle cx="903" cy="198" r="17" fill="black" />
        </mask>
      </defs>

      {/* Ciel, étoiles, lune */}
      <rect x="100" y="150" width="880" height="450" fill="url(#ml-sky)" />
      <g fill="#e9e4d6">
        {STARS.map(([x, y, o]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="2" height="2" opacity={o} />
        ))}
      </g>
      <circle cx="892" cy="206" r="18" fill="#e9e4d6" opacity="0.9" mask="url(#ml-moon)" />

      {/* Arbres */}
      <rect x="146" y="480" width="8" height="22" fill="#0d1110" />
      <ellipse cx="150" cy="402" rx="34" ry="92" fill="#141a17" />
      <g data-l style={delayOf("c5")}>
        <ellipse cx="150" cy="402" rx="34" ry="92" fill="url(#ml-tree-up)" />
      </g>
      <rect x="198" y="486" width="6" height="16" fill="#0d1110" />
      <ellipse cx="201" cy="438" rx="22" ry="60" fill="#121815" />
      <rect x="902" y="450" width="10" height="52" fill="#0d1110" />
      <circle cx="907" cy="408" r="58" fill="#141a17" />

      {/* Sol */}
      <rect x="0" y="500" width="1000" height="100" fill="#0f1317" />
      <rect x="0" y="500" width="1000" height="2" fill="#1a2026" />
      <g data-l style={delayOf("c2")}>
        <ellipse cx="530" cy="506" rx="330" ry="34" fill="url(#ml-glow)" />
      </g>

      {/* Murs */}
      <rect x="250" y="232" width="310" height="268" fill="#2a2f37" />
      <rect x="560" y="362" width="240" height="138" fill="#2a2f37" />
      <rect x="250" y="232" width="22" height="268" fill="#24282f" />

      {/* Lumière des spots sur la façade (festons) */}
      <g data-l style={delayOf("c1")} clipPath="url(#ml-walls)">
        <rect x="250" y="232" width="550" height="268" fill="#ffcf73" opacity="0.06" />
        {mainSpots.map((x) => (
          <ellipse key={x} cx={x} cy="300" rx="44" ry="88" fill="url(#ml-scallop)" />
        ))}
        {wingSpots.map((x) => (
          <ellipse key={x} cx={x} cy="418" rx="36" ry="62" fill="url(#ml-scallop)" />
        ))}
      </g>

      {/* Vitrages : fond éteint */}
      <g fill="#0b0e12">
        <rect x="286" y="262" width="70" height="62" />
        <rect x="446" y="262" width="70" height="62" />
        <rect x="276" y="388" width="100" height="112" />
        <rect x="396" y="388" width="80" height="112" />
        <rect x="596" y="392" width="170" height="108" />
      </g>

      {/* Étage allumé */}
      <g data-l style={delayOf("c3")}>
        <rect x="286" y="262" width="70" height="62" fill="url(#ml-win)" />
        <rect x="446" y="262" width="70" height="62" fill="url(#ml-win)" />
        <g fill="#9c6a2f" opacity="0.55">
          <rect x="296" y="300" width="34" height="24" />
          <rect x="330" y="290" width="16" height="34" />
          <rect x="470" y="288" width="26" height="18" />
        </g>
      </g>

      {/* Pièces de vie allumées */}
      <g data-l style={delayOf("c2")}>
        <rect x="276" y="388" width="100" height="112" fill="url(#ml-win)" />
        <rect x="396" y="388" width="80" height="112" fill="url(#ml-win)" />
        <rect x="596" y="392" width="170" height="108" fill="url(#ml-win)" />
        <g fill="#9c6a2f" opacity="0.6">
          {/* canapé + lampadaire */}
          <rect x="286" y="468" width="62" height="22" />
          <rect x="286" y="456" width="62" height="12" />
          <rect x="361" y="420" width="3" height="80" />
          <rect x="352" y="414" width="20" height="10" />
          {/* séjour : table, suspension, chaises */}
          <rect x="642" y="462" width="74" height="6" />
          <rect x="648" y="468" width="4" height="32" />
          <rect x="706" y="468" width="4" height="32" />
          <rect x="678" y="392" width="2" height="34" />
          <polygon points="664,438 694,438 688,426 670,426" />
          <rect x="626" y="470" width="12" height="30" />
          <rect x="720" y="470" width="12" height="30" />
          {/* cuisine : îlot */}
          <rect x="406" y="462" width="60" height="38" />
        </g>
        {/* Lumière qui sort sur la terrasse */}
        <polygon points="276,500 376,500 400,540 252,540" fill="url(#ml-spill)" />
        <polygon points="396,500 476,500 494,536 378,536" fill="url(#ml-spill)" />
        <polygon points="596,500 766,500 800,540 562,540" fill="url(#ml-spill)" />
      </g>

      {/* Menuiseries, volets */}
      <g fill="none" stroke="#0e1013" strokeWidth="4">
        <rect x="286" y="262" width="70" height="62" />
        <rect x="446" y="262" width="70" height="62" />
        <rect x="276" y="388" width="100" height="112" />
        <rect x="396" y="388" width="80" height="112" />
        <rect x="596" y="392" width="170" height="108" />
        <path d="M326 388v112M681 392v108M436 388v112" />
      </g>
      <g fill="#3a3f47">
        <rect x="286" y="262" width="70" height="16" />
        <rect x="446" y="262" width="70" height="16" />
      </g>
      <g stroke="#2a2f37" strokeWidth="1.5">
        <path d="M288 267h66M288 272h66M448 267h66M448 272h66" />
      </g>

      {/* Porte d'entrée */}
      <rect x="500" y="410" width="38" height="90" fill="#16191e" />
      <rect x="506" y="418" width="6" height="74" fill="#0b0e12" />
      <g data-l style={delayOf("c2")}>
        <rect x="506" y="418" width="6" height="74" fill="url(#ml-win)" />
      </g>
      <rect x="528" y="456" width="3" height="8" fill="#8a909a" />

      {/* Dalles de toit, auvent */}
      <rect x="236" y="218" width="340" height="14" fill="#0e1013" />
      <rect x="548" y="348" width="268" height="14" fill="#0e1013" />
      <rect x="262" y="372" width="130" height="6" fill="#0e1013" />

      {/* Spots encastrés */}
      <g fill="#4a4f57">
        {mainSpots.map((x) => (
          <rect key={x} x={x - 5} y="232" width="10" height="3" />
        ))}
        {wingSpots.map((x) => (
          <rect key={x} x={x - 5} y="362" width="10" height="3" />
        ))}
      </g>
      <g data-l style={delayOf("c1")}>
        {mainSpots.map((x) => (
          <g key={x}>
            <polygon points={`${x - 4},235 ${x + 4},235 ${x + 24},300 ${x - 24},300`} fill="url(#ml-beam-down)" opacity="0.55" />
            <rect x={x - 5} y="232" width="10" height="3" fill="#fff3cf" />
          </g>
        ))}
        {wingSpots.map((x) => (
          <g key={x}>
            <polygon points={`${x - 4},365 ${x + 4},365 ${x + 20},418 ${x - 20},418`} fill="url(#ml-beam-down)" opacity="0.55" />
            <rect x={x - 5} y="362" width="10" height="3" fill="#fff3cf" />
          </g>
        ))}
      </g>

      {/* Appliques */}
      <g fill="#0e1013">
        <rect x="546" y="424" width="7" height="14" />
        <rect x="574" y="404" width="7" height="14" />
        <rect x="783" y="404" width="7" height="14" />
      </g>
      <g data-l style={delayOf("c4")}>
        {[
          [549.5, 424, 438],
          [577.5, 404, 418],
          [786.5, 404, 418],
        ].map(([x, top, bottom]) => (
          <g key={x}>
            <polygon points={`${x - 2},${top} ${x + 2},${top} ${x + 11},${top - 34} ${x - 11},${top - 34}`} fill="url(#ml-beam-up)" />
            <polygon points={`${x - 2},${bottom} ${x + 2},${bottom} ${x + 11},${bottom + 34} ${x - 11},${bottom + 34}`} fill="url(#ml-beam-down)" />
            <rect x={x - 3.5} y={top + 4} width="7" height="6" fill="#fff3cf" />
          </g>
        ))}
      </g>

      {/* Terrasse et piscine */}
      <rect x="560" y="500" width="300" height="6" fill="#2a2f37" />
      <rect x="612" y="518" width="246" height="30" fill="#0c252c" stroke="#2a2f37" strokeWidth="3" />
      <g data-l style={delayOf("c2")} fill="#ffcf73">
        <rect x="622" y="526" width="130" height="2" opacity="0.5" />
        <rect x="636" y="533" width="100" height="2" opacity="0.35" />
        <rect x="650" y="540" width="70" height="2" opacity="0.2" />
      </g>

      {/* Allée et bornes */}
      <polygon points="500,500 538,500 592,600 466,600" fill="#1b1f25" />
      <g data-l style={delayOf("c5")}>
        <polygon points="500,500 538,500 592,600 466,600" fill="#ffcf73" opacity="0.07" />
        {bollards.map(([x, y]) => (
          <ellipse key={`g${x}`} cx={x} cy={y} rx="28" ry="7" fill="url(#ml-glow)" />
        ))}
      </g>
      {bollards.map(([x, y]) => (
        <rect key={`b${x}`} x={x - 3} y={y - 18} width="6" height="18" fill="#1a1e23" />
      ))}
      <g data-l style={delayOf("c5")} fill="#ffe7a8">
        {bollards.map(([x, y]) => (
          <rect key={`t${x}`} x={x - 3} y={y - 18} width="6" height="4" />
        ))}
      </g>
    </svg>
  );
}
