import Link from "next/link";
import Image from "next/image";
import { cacheLife } from "next/cache";
import { site } from "@/lib/site";
import { LINES } from "@/data/site";
import { NotifyForm } from "./NotifyForm";
import wordmark from "../../public/logo-wordmark-ink.png";

async function copyrightYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const NAV: [string, string][] = [
  ["/cafes", "Cafés"],
  ["/products", "Products"],
  ["/why-pha", "Why PHA"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

const SMALL: [string, string][] = [
  ["/certifications", "Certifications"],
  ["/compost", "How to compost it"],
  ["/learn", "Explainers"],
  ["/custom-printing", "Custom printing"],
  ["/account", "Account"],
  ["/shipping-returns", "Shipping and returns"],
  ["/privacy", "Privacy"],
  ["/terms", "Terms"],
];

/**
 * Brief, section 6.10: a thin highlighter rule, the logo set large, the nav,
 * the email, Instagram and TikTok, and "Made in Victoria, BC." On paper, like
 * the rest of the page; the only dark band on the site is the video section.
 */
export async function Footer() {
  const year = await copyrightYear();
  return (
    <footer className="relative mt-24">
      <div className="hl-rule" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 pt-12 md:pt-16">
        <Image src={wordmark} alt="made to disappear." sizes="(min-width: 1120px) 1120px, 100vw" className="block h-auto w-full max-w-[920px]" draggable={false} />

        <div className="mt-12 grid gap-10 md:grid-cols-[1fr_1fr_1.2fr]">
          <nav aria-label="Footer">
            <ul className="space-y-2 text-[17px] font-bold">
              {NAV.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="underline-offset-4 hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-6 space-y-1.5 text-[14px]">
              {SMALL.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="underline-offset-4 hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <address className="space-y-2 text-[15px] not-italic">
            <p className="t-label">Say hello</p>
            <p>
              <a href={`mailto:${site.email}`} className="font-bold underline-offset-4 hover:underline">
                {site.email}
              </a>
            </p>
            {site.phone && site.phoneHref ? (
              <p>
                <a href={site.phoneHref} className="tnum underline-offset-4 hover:underline">
                  {site.phone}
                </a>
              </p>
            ) : null}
            {site.social.map((s) => (
              <p key={s.url}>
                <a href={s.url} className="underline-offset-4 hover:underline" rel="me noopener" target="_blank">
                  {s.name}
                  {s.handle ? ` ${s.handle}` : ""}
                </a>
              </p>
            ))}
          </address>

          <div>
            <p className="t-label">Get updates</p>
            <p className="mt-2 max-w-[36ch] text-[15px]">We send one email when the first cups land in Victoria and one when something new is ready, and nothing else.</p>
            <div className="mt-3 max-w-sm">
              <NotifyForm categorySlug="all" compact buttonLabel="Get updates" />
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-line py-6 text-[13px]">
          <p className="font-bold">{LINES.madeIn}</p>
          <p className="mt-1 text-stone">
            © {year} {site.legalName} Every product we sell is made from 100% certified home-compostable material, certified by {site.certifier}.
          </p>
        </div>
      </div>
    </footer>
  );
}
