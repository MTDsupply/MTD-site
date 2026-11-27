"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const ITEMS: [string, string][] = [
  ["/cafes", "Cafés"],
  ["/products", "Products"],
  ["/why-pha", "Why PHA"],
  ["/about", "About"],
];

/**
 * Four links and the one button. On phones, a full-screen menu on the paper
 * background with big condensed links (brief, section 5). Escape and
 * navigation close it; the page behind stops scrolling while it is open.
 */
export function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  // Close on navigation (state keyed to the route, no effect needed).
  const [seenPath, setSeenPath] = useState(pathname);
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setOpen(false);
  }

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <nav aria-label="Primary" className="hidden md:block">
        <ul className="flex items-center gap-1 text-[16px]">
          {ITEMS.map(([href, label]) => (
            <li key={href}>
              <Link href={href} aria-current={isActive(href) ? "page" : undefined} className={`block px-3 py-2 font-bold text-ink ${isActive(href) ? "underline decoration-[3px] underline-offset-[6px] decoration-highlight" : "hover:underline hover:decoration-[3px] hover:underline-offset-[6px]"}`}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <button type="button" className="btn btn-outline btn-sm md:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((v) => !v)}>
        {open ? "Close" : "Menu"}
      </button>
      {open ? (
        <div id="mobile-nav" className="menu-screen md:hidden">
          <div className="flex items-center justify-between px-4 py-4">
            <span className="t-label">{site.name}</span>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
          <nav aria-label="Mobile" className="px-4 pb-10 pt-4">
            {ITEMS.map(([href, label]) => (
              <Link key={href} href={href} className="big" aria-current={isActive(href) ? "page" : undefined}>
                {label}
              </Link>
            ))}
            <Link href="/cafes#inquiry" className="btn btn-primary btn-lg mt-8 w-full justify-center">
              Switch your café
            </Link>
            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-2 text-[15px]">
              {[
                ["/contact", "Contact"],
                ["/cart", "Cart"],
                ["/account", "Account"],
                ["/certifications", "Certifications"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="underline-offset-4 hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
    </>
  );
}
