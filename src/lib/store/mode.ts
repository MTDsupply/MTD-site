"use client";
import { useSyncExternalStore } from "react";

export type Mode = "consumer" | "business";
export const MODE_COOKIE = "mtd_mode";

const listeners = new Set<() => void>();

function readCookie(): Mode {
  if (typeof document === "undefined") return "business";
  const m = document.cookie.match(new RegExp(`(?:^|; )${MODE_COOKIE}=(business|consumer)`));
  return (m?.[1] as Mode) ?? "business";
}

let cached: Mode | null = null;
function snapshot(): Mode {
  if (cached === null) cached = readCookie();
  return cached;
}

export function setMode(mode: Mode) {
  cached = mode;
  document.cookie = `${MODE_COOKIE}=${mode}; path=/; max-age=31536000; samesite=lax`;
  listeners.forEach((l) => l());
}

/**
 * Business/Consumer unit default, persisted in a cookie. Cafés come first
 * (brief, section 1), so the server snapshot is "business" (cases) and pages
 * stay prerenderable; the client re-reads the cookie after hydration.
 */
export function useMode(): Mode {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    snapshot,
    () => "business",
  );
}
