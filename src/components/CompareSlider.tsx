"use client";

import Image from "next/image";
import { useEffect, useEffectEvent, useRef, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import type { BeforeAfter } from "@/content/realisations";

const clamp = (v: number) => Math.min(100, Math.max(0, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const HINT_KEY = "ec-ba-hint";
/** Tactile : distance avant de décider entre glisser (horizontal) et défiler (vertical) */
const INTENT_PX = 6;

type Gesture = { id: number; x0: number; y0: number; left: number; width: number; mode: "pending" | "drag" };

export function CompareSlider({
  item,
  sizes,
  aspect,
  hint = false,
  className = "",
}: {
  item: BeforeAfter;
  sizes: string;
  aspect?: string;
  hint?: boolean;
  className?: string;
}) {
  const start = item.start ?? 50;
  const stage = useRef<HTMLDivElement>(null);
  const knob = useRef<HTMLDivElement>(null);
  const pos = useRef(start);
  const raf = useRef(0);
  const anim = useRef(0);
  const gesture = useRef<Gesture | null>(null);

  // Au plus une écriture DOM par image : variable CSS + ARIA, sans re-rendu React.
  function paint(v: number) {
    pos.current = clamp(v);
    if (raf.current) return;
    raf.current = requestAnimationFrame(() => {
      raf.current = 0;
      const n = pos.current;
      const r = Math.round(n);
      stage.current?.style.setProperty("--p", String(n));
      knob.current?.setAttribute("aria-valuenow", String(r));
      knob.current?.setAttribute("aria-valuetext", `Avant ${r} %, après ${100 - r} %`);
    });
  }
  function stopAnim() {
    cancelAnimationFrame(anim.current);
    anim.current = 0;
  }
  function animate(path: number[], ms: number) {
    stopAnim();
    if (reduced()) return paint(path[path.length - 1]);
    const segs = path.length - 1;
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / ms);
      const s = Math.min(segs - 1, Math.floor(p * segs));
      paint(path[s] + (path[s + 1] - path[s]) * ease(p * segs - s));
      anim.current = p < 1 ? requestAnimationFrame(step) : 0;
    };
    anim.current = requestAnimationFrame(step);
  }
  function markUsed() {
    stopAnim();
    if (stage.current) stage.current.dataset.used = "";
    try {
      sessionStorage.setItem(HINT_KEY, "1");
    } catch {}
  }
  const pct = (g: Gesture, x: number) => ((x - g.left) / g.width) * 100;
  function beginDrag(e: PointerEvent<HTMLDivElement>, g: Gesture) {
    g.mode = "drag";
    stage.current?.setPointerCapture(e.pointerId);
    if (stage.current) stage.current.dataset.dragging = "";
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.button !== 0 || !stage.current) return;
    markUsed();
    const r = stage.current.getBoundingClientRect();
    const g: Gesture = { id: e.pointerId, x0: e.clientX, y0: e.clientY, left: r.left, width: r.width, mode: "pending" };
    gesture.current = g;
    if (e.pointerType !== "touch") {
      // Souris / stylet : saut immédiat à l'endroit cliqué, puis glisser
      e.preventDefault();
      knob.current?.focus({ preventScroll: true });
      beginDrag(e, g);
      paint(pct(g, e.clientX));
    }
  }
  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    if (g.mode === "pending") {
      const dx = Math.abs(e.clientX - g.x0);
      const dy = Math.abs(e.clientY - g.y0);
      if (dx < INTENT_PX && dy < INTENT_PX) return;
      if (dy > dx) {
        // Geste vertical : on laisse la page défiler
        gesture.current = null;
        return;
      }
      beginDrag(e, g);
    }
    paint(pct(g, e.clientX));
  }
  function onPointerEnd(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    // Simple toucher : le curseur glisse jusqu'au point touché
    if (g.mode === "pending" && e.type === "pointerup") animate([pos.current, clamp(pct(g, e.clientX))], 260);
    gesture.current = null;
    if (stage.current) delete stage.current.dataset.dragging;
  }
  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const p = pos.current;
    const s = e.shiftKey ? 20 : 5;
    const next: Record<string, number> = {
      ArrowLeft: p - s,
      ArrowDown: p - s,
      ArrowRight: p + s,
      ArrowUp: p + s,
      PageDown: p - 20,
      PageUp: p + 20,
      Home: 0,
      End: 100,
    };
    if (!(e.key in next)) return;
    e.preventDefault();
    markUsed();
    paint(next[e.key]);
  }

  const runHint = useEffectEvent(() => {
    if (gesture.current) return;
    try {
      sessionStorage.setItem(HINT_KEY, "1");
    } catch {}
    animate([start, start + 14, start - 10, start], 1600);
  });

  useEffect(() => {
    const el = stage.current;
    if (!hint || !el || reduced()) return;
    try {
      if (sessionStorage.getItem(HINT_KEY)) return;
    } catch {}
    const io = new IntersectionObserver(
      ([en]) => {
        if (!en.isIntersecting) return;
        io.disconnect();
        runHint();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hint]);

  useEffect(
    () => () => {
      cancelAnimationFrame(raf.current);
      cancelAnimationFrame(anim.current);
    },
    [],
  );

  return (
    <div
      ref={stage}
      className={`ba ${className}`}
      data-hint={hint ? "" : undefined}
      style={{ aspectRatio: aspect ?? `${item.width} / ${item.height}`, "--p": start } as CSSProperties}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
    >
      <Image src={item.after} alt={item.afterAlt} fill sizes={sizes} draggable={false} className="ba-img" style={{ objectPosition: item.focus }} {...(item.afterBlur ? { placeholder: "blur", blurDataURL: item.afterBlur } : {})} />
      <div className="ba-before">
        <Image src={item.before} alt={item.beforeAlt} fill sizes={sizes} draggable={false} className="ba-img" style={{ objectPosition: item.focus }} {...(item.beforeBlur ? { placeholder: "blur", blurDataURL: item.beforeBlur } : {})} />
      </div>
      <span className="ba-tag ba-tag-before" aria-hidden="true">
        Avant
      </span>
      <span className="ba-tag ba-tag-after" aria-hidden="true">
        Après
      </span>
      <div className="ba-line" aria-hidden="true" />
      <div
        ref={knob}
        role="slider"
        tabIndex={0}
        className="ba-knob"
        aria-label={`Comparer avant et après : ${item.title}`}
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={start}
        aria-valuetext={`Avant ${start} %, après ${100 - start} %`}
        onKeyDown={onKeyDown}
      >
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
          <path d="M9 6 3 12l6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
        </svg>
      </div>
      <p className="ba-help" aria-hidden="true">
        Glissez pour comparer
      </p>
    </div>
  );
}
