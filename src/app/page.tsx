import Link from "next/link";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { NotifyForm } from "@/components/NotifyForm";
import { PostImage } from "@/components/PostImage";
import { Wordmark } from "@/components/Wordmark";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { DecomposeVideo } from "@/components/DecomposeVideo";
import { post } from "@/data/posts";
import { CAFES_SWITCHED, FOUNDERS, LINES, SURVEY, SURVEY_N } from "@/data/site";
import { SOURCES } from "@/lib/learn";
import { VICTORIA_CAFES } from "@/data/victoria-cafes";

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
const NUMBER_WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

export default function ComingSoonPage() {
  const poster = post("g12");
  const problem = post("01");
  const hereToday = post("g03");
  const lining = post("05");
  const crossed = VICTORIA_CAFES.filter((c) => c.switched).length;
  return (
    <div className="mx-auto max-w-7xl px-4">
    <div className="flex flex-col lg:min-h-dvh">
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
          <div id="signup" className="mt-8 max-w-[420px] scroll-mt-10">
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

    </div>

      {/* 1b. Microplastics (user, 2026-12-23: lean into this angle). Every number is from a study already in learn.ts SOURCES.
          The founders have no document for a flat "no microplastics" claim about our cup, so this says what the studies found
          in ordinary cups and what a PHA particle is, in the words of the why-PHA article, and no more than that. */}
      <section className="mt-14 md:mt-24" aria-labelledby="micro-h">
        <div className="grid gap-10 md:grid-cols-[1.35fr_1fr] md:items-center md:gap-14">
          <Reveal>
            <p className="t-label">Microplastics</p>
            <h2 id="micro-h" className="t-section mt-3 max-w-[11ch]">
              There&rsquo;s plastic in your <span className="hl">coffee.</span>
            </h2>
            <p className="mt-6 max-w-[46ch] text-[18px] leading-[1.45] md:text-[20px]">
              Almost every paper cup is lined with a thin film of plastic, and when you pour a hot drink into it some of that film comes off into the coffee you are about to drink.
            </p>
            <ul className="mt-8 grid max-w-[560px] grid-cols-2 border-t-[3px] border-ink">
              <li className="border-b border-r border-line py-5 pr-5">
                <p className="t-section !text-[clamp(52px,6.4vw,96px)]">25,000</p>
                <p className="mt-3 text-[14px] leading-[1.45]">plastic particles came off an ordinary lined paper cup into one cup of hot water in fifteen minutes.<sup>1</sup></p>
              </li>
              <li className="border-b border-line py-5 pl-5">
                <p className="t-section !text-[clamp(52px,6.4vw,96px)]">3.6x</p>
                <p className="mt-3 text-[14px] leading-[1.45]">as many particles came off cups with the &ldquo;compostable&rdquo; PLA lining as off the ordinary ones.<sup>2</sup></p>
              </li>
            </ul>
            <p className="mt-7 max-w-[46ch] text-[18px] leading-[1.45]">
              Our lining is PHA, which is made by microbes and eaten by microbes. Any lining can shed a particle, and the difference is what that particle is, because a fragment of an ordinary lining stays plastic for good and a fragment of PHA is food for the same microbes that compost the cup.
            </p>
            <p className="mt-6 max-w-[60ch] text-[12px] leading-[1.5] text-stone">
              1. <a href={SOURCES.ranjan.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{SOURCES.ranjan.cite}</a>{" "}
              2. <a href={SOURCES.yang.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{SOURCES.yang.cite}</a>{" "}
              Neither study claims a proven health effect.
            </p>
          </Reveal>
          {lining ? (
            <Reveal>
              <PostImage post={lining} quality={90} sizes="(min-width: 768px) 40vw, 100vw" className="w-full" />
            </Reveal>
          ) : null}
        </div>
      </section>

      {/* 2. Why: the problem in two sentences beside photo 01, and what 167 people on the Inner Harbour said. */}
      <section className="mt-14 md:mt-24" aria-labelledby="problem-h">
        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-center md:gap-14">
          {problem ? (
            <Reveal>
              <PostImage post={problem} quality={90} sizes="(min-width: 768px) 40vw, 100vw" className="w-full" />
            </Reveal>
          ) : null}
          <Reveal>
            <p className="t-label">The problem</p>
            <h2 id="problem-h" className="t-section mt-3 max-w-[13ch]">
              Most compostable cups never compost.
            </h2>
            <p className="mt-6 max-w-[44ch] text-[18px] leading-[1.45]">
              Most takeaway cups say compostable on the side, but most of them need an industrial facility to break down, and the Capital Region&rsquo;s food scraps program doesn&rsquo;t take them, so they end up in the garbage.
            </p>
            <p className="mt-4 max-w-[44ch] text-[18px] leading-[1.45]">
              We asked {SURVEY_N} people on the Inner Harbour if they would pay 15&cent; more for a coffee in a cup that composted at home and had no microplastics.
            </p>
            <ul className="mt-6 grid max-w-[44ch] grid-cols-3 gap-4 border-t border-line pt-4" aria-label={`What ${SURVEY_N} people said`}>
              {SURVEY.map(([n, label]) => (
                <li key={label}>
                  <p className="tnum text-[32px] font-bold leading-none tracking-[-0.03em] md:text-[40px]">{n}%</p>
                  <p className="mt-1.5 text-[13px] leading-[1.4] text-stone">{label}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 3. The cup: the one dark band, the decomposition clip and "Here today. Gone later." */}
      <section className="bleed band-moss mt-14 md:mt-24" aria-labelledby="disappear-h">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-[1.1fr_1fr_1fr] md:items-center md:gap-10 md:py-24">
          <Reveal>
            <h2 id="disappear-h" className="t-section max-w-[9ch]">
              No cup left <span className="hl">behind.</span>
            </h2>
            <p className="mt-6 max-w-[42ch] text-[18px] leading-[1.45] md:text-[20px]">
              PHA is made by microbes and eaten by microbes, so in a home compost our cup goes back to soil, and the home-compost certification requires the material to break down within twelve months.
            </p>
            <p className="mt-5 max-w-[42ch] text-[14px] leading-[1.5] text-paper/85">This is sped up. The cup breaks down in home compost conditions, so please don&rsquo;t litter.</p>
          </Reveal>
          <div className="mx-auto w-full max-w-[460px]">
            <DecomposeVideo mp4="/media/decompose.mp4" webm="/media/decompose.webm" poster="/media/decompose-poster.jpg" />
          </div>
          {hereToday ? (
            <div className="mx-auto w-full max-w-[460px]">
              <PostImage post={hereToday} sizes="(min-width: 768px) 30vw, 100vw" className="!bg-moss" />
            </div>
          ) : null}
        </div>
      </section>

      {/* 4. The board: every café in Victoria we want to switch, a box to tick beside each (user, 2026-12-23). The wording is our
          ambition, never a call-out of anyone on it. Logos stand in for names where we have the file (src/data/victoria-cafes.ts). */}
      <section className="mt-14 md:mt-24" aria-labelledby="board-h">
        <Reveal>
          <p className="t-label">The mission</p>
          <div className="mt-3 grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end md:gap-14">
            <h2 id="board-h" className="t-section max-w-[12ch]">
              Every café in Victoria. One at a <span className="hl">time.</span>
            </h2>
            <div>
              <p className="max-w-[42ch] text-[18px] leading-[1.45]">
                Victoria has some of the best cafés in the country, and our ambition is to see every one of them serving a cup that actually composts. This is the board we keep, and we tick a café off when its cups arrive.
              </p>
              <p className="mt-4 text-[15px] font-bold">
                {crossed} of {VICTORIA_CAFES.length} ticked off. {NUMBER_WORDS[CAFES_SWITCHED] ?? CAFES_SWITCHED} Victoria cafés are already switching.
              </p>
            </div>
          </div>
        </Reveal>
        <ul className="mt-10 grid grid-cols-2 border-l border-t-[3px] border-ink sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" aria-label="Cafés in Victoria on our board">
          {VICTORIA_CAFES.map((c, i) => (
            <li key={c.name} className={`relative flex aspect-[5/3] items-center justify-center border-b border-r border-ink p-4 text-center ${c.switched ? "bg-highlight" : c.dark ? "bg-ink" : "bg-paper-light"}`}>
              <span className={`tnum absolute left-2.5 top-2 text-[11px] ${c.dark && !c.switched ? "text-paper/70" : "text-stone"}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className={`absolute right-2.5 top-2.5 flex h-4 w-4 items-center justify-center border text-[12px] font-bold leading-none ${c.dark && !c.switched ? "border-paper" : "border-ink"}`} aria-hidden="true">
                {c.switched ? "✓" : ""}
              </span>
              {c.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.logo} alt={c.name} loading="lazy" className="absolute left-[14%] top-[24%] h-[58%] w-[72%] object-contain" />
              ) : (
                <span className={`t-heading !text-[clamp(17px,1.9vw,26px)] !leading-[0.95] `}>{c.name}</span>
              )}
              <span className="sr-only">{c.switched ? ", switched" : ", not yet"}</span>
            </li>
          ))}
          <li className="col-span-2 flex items-center justify-center border-b border-r border-ink bg-ink p-4 text-center sm:col-span-1 sm:aspect-[5/3]">
            <a href={`mailto:${site.email}?subject=Put%20our%20caf%C3%A9%20on%20the%20board`} className="text-[15px] font-bold !text-paper underline underline-offset-4">
              Not on the board? Tell us and we&rsquo;ll add you.
            </a>
          </li>
        </ul>
        <p className="mt-4 max-w-[60ch] text-[14px] leading-[1.5] text-stone">
          If you run one of these cafés and want to be ticked off first, or would rather not be on the board, email <a href={`mailto:${site.email}`} className="font-bold underline underline-offset-4">{site.email}</a>.
        </p>
      </section>

      {/* 5. Who: the two founders either side of the line, and the way back up to the sign-up. */}
      <section className="mt-14 pb-14 md:mt-24 md:pb-20" aria-labelledby="founders-h">
        <div className="grid gap-6 md:grid-cols-[1fr_1.15fr_1fr] md:items-center md:gap-10">
          {[FOUNDERS[0], null, FOUNDERS[1]].map((f) =>
            f ? (
              <Reveal key={f.first} className={f === FOUNDERS[0] ? "order-2 md:order-1" : "order-3"}>
                <div className="relative aspect-[4/5] overflow-hidden bg-paper-light">
                  <Image src={f.photo} alt={f.alt} fill quality={90} sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" style={{ filter: "grayscale(1) contrast(1.05)" }} />
                </div>
                <p className="mt-2 text-[15px] font-bold">
                  {f.first}, {f.age}
                </p>
                <p className="text-[13px] text-stone">{f.role}</p>
              </Reveal>
            ) : (
              <Reveal key="text" className="order-1 md:order-2 md:px-2 md:text-center">
                <h2 id="founders-h" className="t-section md:mx-auto md:max-w-[9ch]">
                  Two locals. One cup problem.
                </h2>
                <p className="mt-6 max-w-[34ch] text-[18px] leading-[1.45] md:mx-auto md:max-w-[30ch]">{LINES.founders}</p>
                <p className="mt-7">
                  <a href="#signup" className="btn btn-primary btn-lg">
                    Tell me when you launch
                  </a>
                </p>
              </Reveal>
            ),
          )}
        </div>
      </section>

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
