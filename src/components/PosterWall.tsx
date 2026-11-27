"use client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { Post } from "@/data/posts";

/**
 * "From the street" (addendum, section 3, 6.9b): every post that may render,
 * in order, as posters pasted on a wall. CSS columns give the masonry (2 on
 * phones, 4 from md), a 4 px gap, square corners, and on desktop each tile
 * leans a fixed amount between -1.5° and 1.5° (seeded by its position, so the
 * server and client agree). Click opens a lightbox; arrow keys move, Esc closes.
 * Hover motion is off under prefers-reduced-motion (globals.css).
 */
export function PosterWall({ posts }: { posts: Post[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const n = posts.length;

  const go = useCallback((d: number) => setOpen((i) => (i == null ? i : (i + d + n) % n)), [n]);

  useEffect(() => {
    if (open == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, go]);

  const current = open == null ? null : posts[open];

  return (
    <>
      <div className="wall columns-2 gap-1 md:columns-4">
        {posts.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setOpen(i)}
            className="wall-tile relative mb-1 block w-full break-inside-avoid bg-paper-light"
            style={{ aspectRatio: p.ratio.replace("/", " / "), ["--tilt" as string]: `${(((i * 7919) % 31) / 30) * 3 - 1.5}deg` }}
            aria-label={`Open: ${p.headline}`}
          >
            <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-contain" />
          </button>
        ))}
      </div>

      {current ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/92 p-4" role="dialog" aria-modal="true" aria-label={current.headline} onClick={() => setOpen(null)}>
          <div className="relative h-full max-h-[90vh] w-full max-w-[min(90vw,calc(90vh*0.8))]" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-full w-full" style={{ aspectRatio: current.ratio.replace("/", " / ") }}>
              <Image src={current.src} alt={current.alt} fill sizes="90vw" className="object-contain" priority />
            </div>
          </div>
          <button type="button" onClick={() => setOpen(null)} className="absolute right-4 top-4 bg-paper px-3 py-2 text-[13px] font-bold uppercase tracking-[0.15em] text-ink" aria-label="Close">
            Close
          </button>
          {n > 1 ? (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-paper px-3 py-2 text-[18px] font-bold text-ink"
                aria-label="Previous"
              >
                ←
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-paper px-3 py-2 text-[18px] font-bold text-ink"
                aria-label="Next"
              >
                →
              </button>
            </>
          ) : null}
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[12px] font-bold uppercase tracking-[0.15em] text-paper tnum">
            {(open ?? 0) + 1} / {n}
          </p>
        </div>
      ) : null}
    </>
  );
}
