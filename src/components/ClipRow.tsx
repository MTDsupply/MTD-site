"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import type { Clip } from "@/data/clips";
import { v } from "@/lib/asset-version";

/**
 * Phone-shaped clips in a row (a swipe row on phones, `cols` across from md).
 * Each shows its poster frame until tapped; the tap creates the <video> with
 * sound and the browser's own controls, so nothing loads until someone asks
 * for it and only one clip plays at a time.
 */
export function ClipRow({ items, cols = 3, label }: { items: Clip[]; cols?: 1 | 2 | 3; label: string }) {
  const [active, setActive] = useState<string | null>(null);
  const videos = useRef(new Map<string, HTMLVideoElement>());

  function play(id: string) {
    for (const [k, el] of videos.current) if (k !== id) el.pause();
    setActive(id);
  }

  const grid = cols === 1 ? "md:grid-cols-1" : cols === 2 ? "md:grid-cols-2" : "md:grid-cols-3";
  const width = cols === 1 ? "w-full" : "w-[68%]";
  const sizes = cols === 1 ? "(min-width: 768px) 420px, 100vw" : cols === 2 ? "(min-width: 768px) 40vw, 68vw" : "(min-width: 768px) 30vw, 68vw";

  return (
    <ul className={`carousel -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 md:mx-0 md:grid ${grid} md:gap-5 md:overflow-visible md:px-0`} aria-label={label}>
      {items.map((it) => {
        const on = active === it.id;
        return (
          <li key={it.id} className={`${width} shrink-0 snap-center md:w-auto`}>
            <div className="poster relative aspect-[9/16] overflow-hidden bg-ink">
              {on ? (
                <video
                  ref={(el) => {
                    if (el) videos.current.set(it.id, el);
                    else videos.current.delete(it.id);
                  }}
                  className="absolute inset-0 h-full w-full object-cover"
                  controls
                  playsInline
                  autoPlay
                  preload="metadata"
                  poster={it.poster}
                  onPlay={() => play(it.id)}
                  aria-label={it.title ? `${it.title}: ${it.line}` : it.line}
                >
                  <source src={it.mp4} type="video/mp4" />
                </video>
              ) : (
                <button type="button" onClick={() => play(it.id)} className="group absolute inset-0 block h-full w-full cursor-pointer text-left" aria-label={`Play: ${it.title || it.line}, ${it.seconds} seconds`}>
                  <Image src={v(it.poster)} alt="" fill sizes={sizes} className="object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center border-2 border-paper bg-ink/70 text-paper transition-colors group-hover:bg-ink">
                      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                        <path d="M7 4l13 8-13 8z" />
                      </svg>
                    </span>
                  </span>
                  <span className="absolute bottom-3 right-3 bg-paper px-2 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-ink tnum">{it.seconds}s</span>
                </button>
              )}
            </div>
            {it.line || it.title ? (
              <p className="mt-3 text-[16px] leading-[1.45]">
                {it.title ? <span className="font-bold">{it.title}. </span> : null}
                {it.line}
              </p>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
