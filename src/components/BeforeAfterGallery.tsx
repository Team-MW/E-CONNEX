"use client";

import { useState } from "react";
import type { BeforeAfter } from "@/content/realisations";
import { CompareSlider } from "./CompareSlider";

export function BeforeAfterCaption({
  item,
  dark = false,
  showText = false,
  as: Tag = "figcaption",
}: {
  item: BeforeAfter;
  dark?: boolean;
  showText?: boolean;
  as?: "figcaption" | "div";
}) {
  const meta = [item.commune, item.annee].filter(Boolean).join(" · ");
  return (
    <Tag className="mt-4 max-w-[36rem]">
      <p className={`label ${dark ? "text-white/50" : "text-muted"}`}>
        {item.kind}
        {meta && ` · ${meta}`}
      </p>
      <p className={`t-h3 mt-2 ${dark ? "text-white" : "text-ink"}`}>{item.title}</p>
      <p className={`mt-1 leading-relaxed ${dark ? "text-white/70" : "text-body"}`}>
        <span className="sr-only">Avant : </span>
        {item.from}
        <span aria-hidden="true"> → </span>
        <span className="sr-only">. Après : </span>
        {item.to}
      </p>
      {showText && <p className={`mt-3 text-[0.95rem] leading-relaxed ${dark ? "text-white/60" : "text-muted"}`}>{item.text}</p>}
    </Tag>
  );
}

/** 2 grandes comparaisons, puis 3 plus petites. Sur mobile, les 3 dernières peuvent partager un seul comparateur. */
export function BeforeAfterGallery({
  items,
  dark = false,
  collapseOnMobile = false,
  showText = false,
}: {
  items: BeforeAfter[];
  dark?: boolean;
  collapseOnMobile?: boolean;
  showText?: boolean;
}) {
  const rowA = items.slice(0, 2);
  const rowB = items.slice(2);
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
        {rowA.map((it, i) => (
          <figure key={it.id} className="max-sm:-mx-5">
            <CompareSlider item={it} aspect="4 / 5" hint={i === 0} sizes="(min-width: 1024px) 38rem, (min-width: 640px) 50vw, 100vw" />
            <div className="max-sm:px-5">
              <BeforeAfterCaption item={it} dark={dark} showText={showText} />
            </div>
          </figure>
        ))}
      </div>

      {collapseOnMobile && (
        <div
          role="group"
          aria-label="Choisir un autre chantier"
          className={`mt-14 grid grid-cols-3 border sm:hidden ${dark ? "border-line-dark" : "border-line"}`}
        >
          {rowB.map((it, i) => (
            <button
              key={it.id}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`h-11 text-sm font-semibold ${
                i === active ? (dark ? "bg-signal text-night" : "bg-night text-white") : dark ? "text-white/70" : "text-steel"
              }`}
            >
              {it.kind}
            </button>
          ))}
        </div>
      )}

      <div className={`grid gap-x-6 gap-y-12 sm:mt-16 sm:grid-cols-3 ${collapseOnMobile ? "mt-6" : "mt-12"}`}>
        {rowB.map((it, i) => (
          <figure key={it.id} className={collapseOnMobile && i !== active ? "max-sm:hidden" : ""}>
            <CompareSlider item={it} aspect="3 / 4" sizes="(min-width: 1024px) 25rem, (min-width: 640px) 33vw, 100vw" />
            <BeforeAfterCaption item={it} dark={dark} showText={showText} />
          </figure>
        ))}
      </div>
    </div>
  );
}
