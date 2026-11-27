"use client";
import { useEffect, useRef, useState } from "react";

/**
 * The ten-second decomposition clip (brief, section 6.3): a 4:5 well that
 * shows the poster frame until the clip is within a screen of the viewport,
 * then loads one source and autoplays muted on a loop. Under
 * prefers-reduced-motion the CSS hides the video and the poster stays.
 */
export function DecomposeVideo({ mp4, webm, poster, className = "" }: { mp4: string; webm?: string; poster: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`video-well relative aspect-[4/5] overflow-hidden bg-moss ${className}`} data-playing={playing ? "" : undefined}>
      {near ? (
        <video autoPlay muted loop playsInline preload="metadata" poster={poster} onPlaying={() => setPlaying(true)} aria-label="A paper cup on moss breaking down to nothing, sped up">
          {webm ? <source src={webm} type="video/webm" /> : null}
          <source src={mp4} type="video/mp4" />
        </video>
      ) : null}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={poster} alt="A paper cup standing on compost" className="poster" width={768} height={960} loading="lazy" />
    </div>
  );
}
