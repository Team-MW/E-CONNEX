"use client";

import Image from "next/image";
import { useState } from "react";
import type { BeforeAfter } from "@/content/realisations";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

/** Grande comparaison + sélecteur de chantiers. */
export function BeforeAfterShowcase({ items }: { items: BeforeAfter[] }) {
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7">
        <BeforeAfterSlider key={current.id} item={current} aspect="4 / 5" sizes="(min-width: 1024px) 55vw, 100vw" hint={active === 0} caption={false} />
        <p className="mt-4 flex items-center gap-2 text-sm text-muted lg:hidden">
          <span aria-hidden="true">↔</span> Glissez sur la photo pour comparer
        </p>
      </div>

      <div className="lg:col-span-5">
        <div aria-live="polite" className="border-b border-line pb-8">
          <p className="label text-subtle">
            Chantier {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </p>
          <h3 className="h-section mt-3 text-3xl sm:text-4xl text-balance">{current.title}</h3>
          <p className="mt-4 text-lg leading-relaxed text-muted">{current.text}</p>
          <p className="mt-5 hidden items-center gap-2 text-sm text-muted lg:flex">
            <span aria-hidden="true">↔</span> Faites glisser sur la photo, ou utilisez les flèches du clavier.
          </p>
        </div>

        <ul className="mt-2" aria-label="Choisir un chantier">
          {items.map((it, i) => {
            const on = i === active;
            return (
              <li key={it.id}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  className={`group grid w-full grid-cols-[4.5rem_1fr] items-center gap-4 border-b border-line py-3 text-left transition-colors ${on ? "" : "hover:bg-white"}`}
                >
                  <span className={`relative block aspect-square overflow-hidden bg-graphite ring-2 ring-offset-2 ring-offset-paper ${on ? "ring-ink" : "ring-transparent"}`}>
                    <Image src={it.after} alt="" fill sizes="72px" className={`object-cover transition-opacity ${on ? "" : "opacity-75 group-hover:opacity-100"}`} />
                  </span>
                  <span>
                    <span className={`block font-semibold leading-snug ${on ? "text-ink" : "text-steel"}`}>{it.title}</span>
                    <span className="mt-0.5 block text-sm text-muted">{it.short}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
