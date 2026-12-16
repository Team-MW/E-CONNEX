"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { BeforeAfter } from "@/content/realisations";

type Props = {
  item: BeforeAfter;
  sizes?: string;
  priority?: boolean;
  /** Ratio d'affichage imposé (sinon celui des photos) */
  aspect?: string;
  /** Petite animation d'invite au premier affichage */
  hint?: boolean;
  caption?: boolean;
  className?: string;
};

const clamp = (n: number) => Math.min(100, Math.max(0, n));

export function BeforeAfterSlider({ item, sizes = "(min-width: 1024px) 33vw, 100vw", priority = false, aspect, hint = true, caption = true, className = "" }: Props) {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [animating, setAnimating] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const hinted = useRef(false);

  const fromClientX = useCallback((clientX: number) => {
    const el = frame.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(clamp(((clientX - r.left) / r.width) * 100));
  }, []);

  // Invite : le curseur glisse légèrement une fois, quand la comparaison devient visible.
  useEffect(() => {
    const el = frame.current;
    if (!el || !hint || hinted.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: number[] = [];
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hinted.current) return;
        hinted.current = true;
        io.disconnect();
        setAnimating(true);
        const steps: [number, number][] = [
          [62, 350],
          [38, 900],
          [50, 1450],
        ];
        steps.forEach(([p, t]) => timers.push(window.setTimeout(() => setPos(p), t)));
        timers.push(window.setTimeout(() => setAnimating(false), 1900));
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [hint]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    hinted.current = true;
    setAnimating(false);
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    fromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) fromClientX(e.clientX);
  };
  const stop = () => setDragging(false);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    const map: Record<string, number> = { ArrowLeft: pos - step, ArrowDown: pos - step, ArrowRight: pos + step, ArrowUp: pos + step, Home: 0, End: 100, PageDown: pos - 10, PageUp: pos + 10 };
    if (e.key in map) {
      e.preventDefault();
      setAnimating(false);
      setPos(clamp(map[e.key]));
    }
  };

  const ease = animating ? "duration-500 ease-in-out" : "duration-0";

  return (
    <figure className={className}>
      <div
        ref={frame}
        role="slider"
        tabIndex={0}
        aria-label={`Comparer avant et après : ${item.title}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        aria-valuetext={`${Math.round(pos)} % de la photo avant visible`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stop}
        onPointerCancel={stop}
        onKeyDown={onKeyDown}
        className={`group relative cursor-ew-resize touch-pan-y select-none overflow-hidden bg-graphite outline-offset-4 ${dragging ? "cursor-grabbing" : ""}`}
        style={{ aspectRatio: aspect ?? `${item.width} / ${item.height}` }}
      >
        <Image src={item.after} alt={item.afterAlt} fill sizes={sizes} priority={priority} draggable={false} className="pointer-events-none object-cover" />
        <div className={`pointer-events-none absolute inset-0 transition-[clip-path] ${ease}`} style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={item.before} alt={item.beforeAlt} fill sizes={sizes} priority={priority} draggable={false} className="object-cover" />
        </div>

        <span className="label pointer-events-none absolute left-3 top-3 bg-ink/85 px-2.5 py-1.5 text-white backdrop-blur-sm">Avant</span>
        <span className="label pointer-events-none absolute right-3 top-3 bg-signal px-2.5 py-1.5 text-ink">Après</span>

        <div className={`pointer-events-none absolute inset-y-0 transition-[left] ${ease}`} style={{ left: `${pos}%` }} aria-hidden="true">
          <div className="absolute inset-y-0 -ml-px w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.5)]" />
          <div
            className={`absolute left-0 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-white text-ink shadow-[0_6px_20px_rgba(0,0,0,0.35)] transition-transform duration-150 ${dragging ? "scale-90" : "group-hover:scale-105"}`}
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none">
              <path d="M9 7 4 12l5 5M15 7l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
            </svg>
          </div>
        </div>
      </div>
      {caption && (
        <figcaption className="mt-4">
          <p className="text-lg font-semibold leading-snug">{item.title}</p>
          <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{item.text}</p>
        </figcaption>
      )}
    </figure>
  );
}
