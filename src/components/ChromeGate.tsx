"use client";
import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";

/**
 * Hides the site header and footer on paid-traffic landing pages under /go/.
 * The pathname read sits in its own Suspense boundary so routes with dynamic
 * params (order detail) can still prerender a static shell; the chrome then
 * streams in with the rest of the page.
 */
export function ChromeGate({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <Gate>{children}</Gate>
    </Suspense>
  );
}

/** The coming-soon branch shows no site header or footer anywhere; only /admin keeps them so the team can get around. */
function Gate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (!pathname.startsWith("/admin")) return null;
  return <>{children}</>;
}
