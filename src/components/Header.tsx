import Link from "next/link";
import { Wordmark } from "./Wordmark";
import { Nav } from "./Nav";
import { CartButton } from "./CartButton";

/**
 * Brief, section 5: logo on the left, Cafés · Products · Why PHA · About,
 * one button ("Switch your café"), and on phones a full-screen menu on paper.
 * No search, no mode toggle, no announcement band: the page is the pitch.
 */
export function Header() {
  return (
    <header className="site-header sticky top-0 z-30">
      <div className="header-surface">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-4 md:gap-8">
          <Link href="/" className="shrink-0" aria-label="Made to Disappear home">
            <Wordmark className="wm-dark h-5 sm:h-6 md:h-7" />
            <Wordmark className="wm-light h-5 sm:h-6 md:h-7" variant="white" priority={false} />
          </Link>
          <Nav />
          <div className="ml-auto flex items-center gap-2 md:gap-3">
            <Link href="/cafes#inquiry" className="btn btn-primary btn-sm hidden md:inline-flex">
              Switch your café
            </Link>
            <CartButton />
          </div>
        </div>
      </div>
    </header>
  );
}
