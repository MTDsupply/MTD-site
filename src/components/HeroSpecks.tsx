"use client";
import { useEffect, useRef } from "react";

/**
 * The coming-soon hero acts out its headline (user, 2026-12-23). The page opens covered in 25,000 drifting specks (the number
 * of plastic particles one ordinary cup shed in the study the next section cites), the highlighter draws itself under
 * "microplastics." and wipes them off the page, a few drift back and the pointer pushes them away, and on the way down the
 * word crumbles to dust from its right edge. Everything here is a layer on top: the headline, text and form render without
 * it, the canvas takes no pointer events, and under reduced motion nothing mounts and the page is the clean, still hero.
 *
 * It drives two custom properties on the `.hl-draw` span (globals.css): --hl-p, how much of the highlighter is drawn, and
 * --erode, how much of the word has gone.
 */
const COUNT = 25000;
const INK = "11, 11, 10";
const DRIFT_MS = 900; // the dirty page, before the wipe
const WIPE_MS = 1500; // the front crossing the page
const BUCKETS = [0.3, 0.5, 0.7, 0.9];

export function HeroSpecks({ target = ".hl-draw" }: { target?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const word = document.querySelector<HTMLElement>(target);
    if (!canvas || !word) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0;
    let H = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();

    // Specks: x, y, vx, vy, size, alpha bucket, state (0 drifting, 1 swept), life.
    const n = COUNT;
    const x = new Float32Array(n);
    const y = new Float32Array(n);
    const vx = new Float32Array(n);
    const vy = new Float32Array(n);
    const sz = new Float32Array(n);
    const bucket = new Uint8Array(n);
    const swept = new Uint8Array(n);
    const life = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      x[i] = Math.random() * W;
      y[i] = Math.random() * H;
      vx[i] = (Math.random() - 0.5) * 14;
      vy[i] = (Math.random() - 0.5) * 14;
      sz[i] = 0.8 + Math.random() * Math.random() * 2.2;
      bucket[i] = (Math.random() * BUCKETS.length) | 0;
      life[i] = 1;
    }
    // The few that drift back afterwards.
    const IDLE = Math.round(Math.min(360, (W * H) / 4200));
    let idleReady = false;
    let idleAlpha = 0;

    // Dust for the crumbling word: sampled from the word's own letterforms.
    let dust: { ox: number; oy: number; th: number; dx: number; dy: number; s: number }[] = [];
    let dustFor = "";
    const sampleWord = () => {
      const r = word.getBoundingClientRect();
      const key = `${Math.round(r.width)}x${Math.round(r.height)}`;
      if (key === dustFor || r.width < 10) return;
      dustFor = key;
      const cs = getComputedStyle(word);
      const off = document.createElement("canvas");
      off.width = Math.ceil(r.width);
      off.height = Math.ceil(r.height);
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return;
      o.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      try {
        (o as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = cs.letterSpacing;
      } catch {}
      const text = cs.textTransform === "uppercase" ? (word.textContent ?? "").toUpperCase() : (word.textContent ?? "");
      const m = o.measureText(text);
      o.textBaseline = "alphabetic";
      o.fillStyle = "#000";
      o.fillText(text, 0, m.fontBoundingBoxAscent);
      const data = o.getImageData(0, 0, off.width, off.height).data;
      const step = r.width > 700 ? 3 : 2;
      const out: typeof dust = [];
      for (let py = 0; py < off.height; py += step) {
        for (let px = 0; px < off.width; px += step) {
          if (data[(py * off.width + px) * 4 + 3] > 128) {
            out.push({
              ox: px,
              oy: py,
              th: 1 - px / off.width + (Math.random() - 0.5) * 0.05,
              dx: 0.4 + Math.random() * 1.1,
              dy: -0.25 + Math.random() * 0.9,
              s: step * (0.5 + Math.random() * 0.7),
            });
          }
        }
      }
      dust = out;
    };

    let px = -9999;
    let py = -9999;
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
    };
    const onLeave = () => {
      px = py = -9999;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", size);

    word.style.setProperty("--hl-p", "0%");
    word.classList.add("hl-live");

    const start = performance.now();
    let last = start;
    let raf = 0;
    let introDone = false;

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now - start;
      const rect = word.getBoundingClientRect();
      // Gone by the time the word reaches the top of the screen (it sits high on phones), or half a screen of scrolling, whichever is sooner.
      const erode = Math.max(0, Math.min(1, window.scrollY / Math.max(80, Math.min(H * 0.5, (rect.bottom + window.scrollY) * 0.75))));
      ctx.clearRect(0, 0, W, H);
      // Nothing to draw once the hero has gone by.
      if (introDone && erode >= 1 && rect.bottom < -H * 0.4) return;

      // The wipe: a front that crosses the page, lined up with the highlighter's tip while it is under the word.
      const q = (t - DRIFT_MS) / WIPE_MS; // 0..1 over the whole page
      const front = -80 + q * (W + 160);
      const hlP = Math.max(0, Math.min(1, (front - rect.left) / Math.max(1, rect.width)));
      if (!introDone) word.style.setProperty("--hl-p", `${(hlP * 100).toFixed(1)}%`);

      if (!introDone) {
        const fadeIn = Math.min(1, t / 280);
        for (let b = 0; b < BUCKETS.length; b++) {
          ctx.fillStyle = `rgba(${INK}, ${BUCKETS[b] * fadeIn})`;
          ctx.beginPath();
          for (let i = b; i < n; i += 1) {
            if (bucket[i] !== b || life[i] <= 0) continue;
            if (!swept[i] && x[i] < front) {
              swept[i] = 1;
              vx[i] = 500 + Math.random() * 900;
              vy[i] = (Math.random() - 0.5) * 260;
            }
            if (swept[i]) {
              life[i] -= dt * 2.4;
              if (life[i] <= 0) continue;
            }
            x[i] += vx[i] * dt;
            y[i] += vy[i] * dt;
            const s = swept[i] ? sz[i] * life[i] : sz[i];
            ctx.rect(x[i], y[i], s, s);
          }
          ctx.fill();
        }
        if (q > 1.25) {
          introDone = true;
          word.style.setProperty("--hl-p", "100%");
          // Recycle the first few as the specks that drift back in from the edges.
          for (let i = 0; i < IDLE; i++) {
            const edge = Math.random();
            x[i] = edge < 0.5 ? (edge < 0.25 ? Math.random() * W * 0.12 : W - Math.random() * W * 0.12) : Math.random() * W;
            y[i] = edge < 0.5 ? Math.random() * H : edge < 0.75 ? Math.random() * H * 0.1 : H - Math.random() * H * 0.14;
            vx[i] = (Math.random() - 0.5) * 10;
            vy[i] = (Math.random() - 0.5) * 10;
          }
          idleReady = true;
        }
      }

      if (idleReady) {
        idleAlpha = Math.min(1, idleAlpha + dt * 0.5);
        const a = idleAlpha * (1 - erode);
        if (a > 0.01) {
          ctx.fillStyle = `rgba(${INK}, ${0.55 * a})`;
          ctx.beginPath();
          for (let i = 0; i < IDLE; i++) {
            const ddx = x[i] - px;
            const ddy = y[i] - py;
            const d2 = ddx * ddx + ddy * ddy;
            if (d2 < 150 * 150 && d2 > 1) {
              const f = (1 - Math.sqrt(d2) / 150) * 900 * dt;
              const d = Math.sqrt(d2);
              vx[i] += (ddx / d) * f;
              vy[i] += (ddy / d) * f;
            }
            vx[i] *= 0.985;
            vy[i] *= 0.985;
            vx[i] += (Math.random() - 0.5) * 3 * dt * 10;
            vy[i] += (Math.random() - 0.5) * 3 * dt * 10;
            x[i] += vx[i] * dt;
            y[i] += vy[i] * dt;
            if (x[i] < -10) x[i] = W + 10;
            if (x[i] > W + 10) x[i] = -10;
            if (y[i] < -10) y[i] = H + 10;
            if (y[i] > H + 10) y[i] = -10;
            ctx.rect(x[i], y[i], sz[i], sz[i]);
          }
          ctx.fill();
        }
      }

      // The word crumbling on the way down: it goes from the right edge, and scrolling back up puts it together again.
      word.style.setProperty("--erode", erode.toFixed(4));
      if (erode > 0 && rect.bottom > -200) {
        sampleWord();
        const reach = Math.max(260, rect.width * 0.32);
        for (let pass = 0; pass < 2; pass++) {
          ctx.fillStyle = `rgba(${INK}, ${pass === 0 ? 0.9 : 0.45})`;
          ctx.beginPath();
          for (let i = 0; i < dust.length; i++) {
            const p = dust[i];
            const age = (erode - p.th) * 2.6;
            if (age <= 0 || age >= 1) continue;
            if ((age < 0.45 ? 0 : 1) !== pass) continue;
            const ease = age * (2 - age);
            const s = p.s * (1 - age * 0.7);
            ctx.rect(rect.left + p.ox + p.dx * ease * reach, rect.top + p.oy + (p.dy * ease + age * age * 0.9) * reach, s, s);
          }
          ctx.fill();
        }
      }
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", size);
      word.classList.remove("hl-live");
      word.style.removeProperty("--hl-p");
      word.style.removeProperty("--erode");
    };
  }, [target]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 h-full w-full" />;
}
