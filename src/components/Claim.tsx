import type { ReactNode } from "react";

/**
 * An environmental or factual claim that is not yet backed by a certificate,
 * test report or source (brief, section 8). Unverified claims render with a
 * dashed outline in development and do not render at all in production, so
 * nothing goes live before the paperwork does. Pass `verified` once the
 * source is on file and add it to TODO.md's done list.
 */
export function Claim({ verified, children, as: Tag = "span", className = "" }: { verified: boolean; children: ReactNode; as?: "span" | "p" | "li" | "div" | "td"; className?: string }) {
  if (verified) return <Tag className={className || undefined}>{children}</Tag>;
  if (process.env.NODE_ENV === "production") return null;
  return <Tag className={`claim-unverified ${className}`.trim()}>{children}</Tag>;
}

/** True when an unverified claim would be visible, so layouts can drop an empty row in production. */
export const SHOW_UNVERIFIED = process.env.NODE_ENV !== "production";
