"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/content/realisations";

type Group = { id: string; title: string; photos: Photo[] };

/** Rangées « justifiées » (chaque photo garde son ratio) + visionneuse sur <dialog> natif. */
export function PhotoRows({ groups }: { groups: Group[] }) {
  const all = groups.flatMap((g) => g.photos);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const total = all.length;

  const open = (i: number, el: HTMLButtonElement) => {
    opener.current = el;
    setIndex(i);
  };
  const close = () => dialog.current?.close();
  const go = (d: number) => setIndex((i) => (i === null ? i : (i + d + total) % total));

  useEffect(() => {
    if (index !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [index]);

  const current = index === null ? null : all[index];

  return (
    <>
      <div className="space-y-20">
        {groups.map((g) => (
          <section key={g.id} id={g.id} className="scroll-mt-28">
            <h2 className="t-h2">{g.title}</h2>
            <div className="mt-8 grid grid-cols-2 gap-2 lg:flex">
              {g.photos.map((p, i) => {
                const landscape = p.width > p.height;
                const oddLast = !landscape && i === g.photos.length - 1 && g.photos.filter((x) => x.height >= x.width).length % 2 === 1;
                return (
                  <figure
                    key={p.src}
                    className={landscape || oddLast ? "col-span-2" : ""}
                    style={{ flex: `${p.width / p.height} 1 0%` }}
                  >
                    <button
                      type="button"
                      onClick={(e) => open(all.indexOf(p), e.currentTarget)}
                      className="group block w-full cursor-zoom-in"
                      aria-label={`Agrandir : ${p.title}`}
                    >
                      <div
                        className={`relative overflow-hidden bg-graphite ${oddLast ? "max-lg:!aspect-[4/5]" : ""}`}
                        style={{ aspectRatio: `${p.width} / ${p.height}` }}
                      >
                        <Image
                          src={p.src}
                          alt={p.alt}
                          fill
                          sizes="(min-width: 1024px) 40vw, 50vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                          {...(p.blur ? { placeholder: "blur" as const, blurDataURL: p.blur } : {})}
                        />
                      </div>
                    </button>
                    <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <span className="text-[0.95rem] font-medium">{p.title}</span>
                      <span className="label text-muted">{p.tag}</span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label="Photo agrandie"
        className="lightbox"
        onClose={() => {
          setIndex(null);
          opener.current?.focus();
        }}
        onClick={(e) => e.target === e.currentTarget && close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        {current && index !== null && (
          <div className="grid h-full grid-rows-[auto_1fr_auto]">
            <div className="flex items-center justify-between px-4 py-3">
              <p className="label text-white/60" aria-live="polite">
                {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} · {current.tag}
              </p>
              <button type="button" onClick={close} className="btn-outline-light h-10 px-3" autoFocus>
                Fermer
              </button>
            </div>
            <div className="relative min-h-0">
              <Image key={current.src} src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
            </div>
            <div className="flex items-center justify-between gap-4 px-4 py-4">
              <button type="button" onClick={() => go(-1)} className="btn-outline-light h-11 px-4" aria-label="Photo précédente">
                ←
              </button>
              <span className="text-center text-sm text-white/80">{current.title}</span>
              <button type="button" onClick={() => go(1)} className="btn-outline-light h-11 px-4" aria-label="Photo suivante">
                →
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
