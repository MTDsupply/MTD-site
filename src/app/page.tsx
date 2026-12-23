import Link from "next/link";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { NotifyForm } from "@/components/NotifyForm";
import { PostImage } from "@/components/PostImage";
import { Wordmark } from "@/components/Wordmark";
import { post } from "@/data/posts";

const DESCRIPTION = "Made to Disappear makes a coffee cup that composts at home, lining and all. We are launching in Victoria, BC first. Leave your email and we will tell you when the cups land.";

export const metadata = pageMeta({
  title: `${site.name} | Coming soon, starting in Victoria`,
  description: DESCRIPTION,
  path: "/",
});

/*
 * The coming-soon page (branch `coming-soon`, 2026-12-23). It stands in for the whole site until launch: every other route
 * redirects here (next.config.ts) and the header and footer are off (ChromeGate). The full site is the tag
 * `launch-ready-2026-12` on branch `brief`. Same paper, poster type and highlighter as that site, one screen tall from lg:
 * the headline, a line about the cup, the email sign-up and the contact links on the left, poster g12 whole on the right.
 */
export default function ComingSoonPage() {
  const poster = post("g12");
  return (
    <div className="mx-auto flex max-w-7xl flex-col px-4 lg:min-h-dvh">
      <header className="py-6">
        <Wordmark className="h-5" />
      </header>

      <div className="grid flex-1 items-center gap-10 pb-10 lg:grid-cols-[1fr_auto] lg:gap-14">
        <section aria-labelledby="soon">
          <p className="t-label">Coming soon</p>
          <h1 id="soon" className="t-hero mt-4 max-w-[9ch] !text-[clamp(60px,9vw,136px)]">
            Starting in <span className="hl">Victoria.</span>
          </h1>
          <p className="mt-9 max-w-[40ch] text-[18px] leading-[1.45] md:text-[20px]">
            We make a coffee cup that actually composts, in a backyard compost pile, lining and all. We grew up in Victoria, so the first cups are going to cafés here, and the rest of Canada comes after that.
          </p>
          <div className="mt-8 max-w-[420px]">
            <p className="text-[15px] font-bold">Leave your email and we&rsquo;ll tell you when the cups land.</p>
            <div className="mt-3">
              <NotifyForm categorySlug="all" compact buttonLabel="Tell me when you launch" />
            </div>
          </div>
        </section>

        {poster ? (
          <PostImage
            post={poster}
            priority
            quality={90}
            sizes="(min-width: 640px) 576px, 100vw"
            className="w-full max-w-[560px] lg:h-[min(calc(100dvh-170px),720px,52vw)] lg:w-auto lg:max-w-none"
          />
        ) : null}
      </div>

      <footer className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line py-5 text-[14px]">
        <a href={`mailto:${site.email}`} className="font-bold underline-offset-4 hover:underline">
          {site.email}
        </a>
        {site.social.map((s) => (
          <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
            {s.name}
          </a>
        ))}
        <Link href="/privacy" className="underline-offset-4 hover:underline">
          Privacy
        </Link>
        <span className="md:ml-auto">Made in Victoria, BC. {site.legalName}</span>
      </footer>
    </div>
  );
}
