import Link from "next/link";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { NotifyForm } from "@/components/NotifyForm";
import { HeroSpecks } from "@/components/HeroSpecks";
import { Wordmark } from "@/components/Wordmark";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { ClipRow } from "@/components/ClipRow";
import { INTERVIEWS } from "@/data/clips";
import { DecomposeVideo } from "@/components/DecomposeVideo";
import { FOUNDERS, SURVEY, SURVEY_N } from "@/data/site";
import { SOURCES } from "@/lib/learn";
import { VICTORIA_CAFES } from "@/data/victoria-cafes";

const DESCRIPTION = "Made to Disappear wants to make Victoria the first city that takes its coffee without microplastics, with a paper cup that composts at home, lining and all. Leave your email and we will tell you when the cups land.";

export const metadata = pageMeta({
  title: `${site.name} | Coffee without microplastics, starting in Victoria`,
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
  const crossed = VICTORIA_CAFES.filter((c) => c.switched).length;
  const sulli = FOUNDERS[0];
  return (
    <div className="mx-auto max-w-7xl px-4">
    <HeroSpecks />
    <div className="flex flex-col lg:min-h-dvh">
      <header className="py-6">
        <Wordmark className="h-5" />
      </header>

      {/* Brand guide v4 (December 2026, the four sheets at the repo root): health leads, so the headline is the no-microplastics
          mission and Victoria is the label; white ground, ink, and the highlighter once on the whole page, here. */}
      <section className="flex flex-1 flex-col pb-10" aria-labelledby="soon">
        <p className="t-label">Coming soon &middot; Starting in Victoria</p>
        <h1 id="soon" className="t-hero mt-4 !text-[clamp(46px,12.2vw,172px)]">
          Coffee without <span className="hl hl-draw">microplastics.</span>
        </h1>
        {/* The aside under the headline (user, 2026-12-23): no microplastics is the message, composting is the afterthought, kept small. */}
        <p className="mt-5 text-center text-[15px] leading-[1.4] text-stone md:mt-7 md:text-[18px]">(Oh yeah, it&rsquo;s also home compostable.)</p>
        <div className="mt-10 flex flex-1 items-end justify-center">
          <div className="w-full text-center">
            <p className="mx-auto max-w-[62ch] text-[18px] leading-[1.45] md:text-[21px]">
              Our mission is to make Victoria the first city that takes its coffee without microplastics. We&rsquo;re two locals who made a paper cup with no microplastics, and the first cups are going to cafés here before the rest of Canada.
            </p>
            <div id="signup" className="mx-auto mt-8 max-w-[420px] scroll-mt-10">
              <p className="text-[15px] font-bold">Leave your email and we&rsquo;ll tell you when the cups land.</p>
              <div className="mt-3">
                <NotifyForm categorySlug="all" compact buttonLabel="Tell me when you launch" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

      {/* 2. The one info screen (user, 2026-12-23: hero, one page of info, then the board). Microplastics lead, because that
          is the angle the founders want. Every number is from a study in learn.ts SOURCES, the survey or the certification;
          there is no document yet for a flat "no microplastics" claim about our cup, so the copy says what a PHA particle is. */}
      {/* Layout (user, 2026-12-23, who disliked the three cramped columns): the headline and two lines on the left with the clip
          on the right, then the four numbers in one row across the full width with room around each. */}
      <section className="flex flex-col justify-center py-14 lg:min-h-dvh lg:py-16" aria-labelledby="info-h">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end md:gap-16">
          <Reveal>
            <p className="t-label">Why we made it</p>
            <h2 id="info-h" className="t-section mt-3 max-w-[15ch] !text-[clamp(48px,7.6vw,112px)]">
              There&rsquo;s plastic in your coffee.
            </h2>
            <p className="mt-7 max-w-[46ch] text-[18px] leading-[1.5] md:text-[20px]">
              Most paper cups have a thin plastic lining to stop them leaking, and hot coffee leaches tiny bits of that plastic into your drink. We made a cup without that lining, so your coffee has no microplastics in it.
            </p>
          </Reveal>
          <div className="w-full max-w-[300px] md:w-[280px]">
            <DecomposeVideo mp4="/media/decompose.mp4" webm="/media/decompose.webm" poster="/media/decompose-poster.jpg" />
            <p className="mt-3 text-[12.5px] leading-[1.5] text-stone">Our cup breaking down in soil, sped up.</p>
          </div>
        </div>
        <Reveal className="mt-12 md:mt-16">
          <ul className="grid grid-cols-2 gap-x-8 gap-y-8 border-t-[3px] border-ink pt-7 lg:grid-cols-4 lg:gap-x-12">
            {[
              ["25,000", <>bits of plastic came off one ordinary paper cup into a hot drink in fifteen minutes.<sup>1</sup></>],
              ["3.6x", <>as many came off the cups that are sold as compostable.<sup>2</sup></>],
              ["6 months", <>is the longest our material is allowed to take to break apart in a home compost.<sup>3</sup></>],
              [`${SURVEY[0][0]}%`, <>of the {SURVEY_N} people we asked in Victoria would pay 15&cent; more for a cup like this.</>],
            ].map(([n, text], i) => (
              <li key={i}>
                <p className="t-section whitespace-nowrap !text-[clamp(40px,4.6vw,68px)]">{n}</p>
                <p className="mt-3 max-w-[26ch] text-[15px] leading-[1.45]">{text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[11.5px] leading-[1.5] text-stone">
            Sources: 1.{" "}
            <a href={SOURCES.ranjan.href} target="_blank" rel="noopener noreferrer" title={SOURCES.ranjan.cite} className="underline underline-offset-2">Journal of Hazardous Materials, 2021</a>. 2.{" "}
            <a href={SOURCES.yang.href} target="_blank" rel="noopener noreferrer" title={SOURCES.yang.cite} className="underline underline-offset-2">Chemical Engineering Journal, 2023</a>. 3.{" "}
            <a href={SOURCES.tuvOk02.href} target="_blank" rel="noopener noreferrer" title={SOURCES.tuvOk02.cite} className="underline underline-offset-2">T&Uuml;V Austria, OK compost HOME</a>. Neither study claims a proven health effect.
          </p>
        </Reveal>
      </section>

      {/* 4. The board: every café in Victoria we want to switch, a box to tick beside each (user, 2026-12-23). The wording is our
          ambition, never a call-out of anyone on it. Logos stand in for names where we have the file (src/data/victoria-cafes.ts). */}
      <section className="pb-14 md:pb-20" aria-labelledby="board-h">
        <Reveal>
          <div className="text-center">
            <p className="t-label">The mission</p>
            <h2 id="board-h" className="t-section mx-auto mt-7 max-w-[22ch] md:mt-10">
              Every café in Greater Victoria. One at a time.
            </h2>
            <p className="mx-auto mt-7 max-w-[64ch] text-[18px] leading-[1.45] md:text-[20px]">
              Victoria and the towns around it have some of the best cafés in the country, and our ambition is to see every one of them, from Sooke to Sidney, serving coffee without microplastics. This is the board we keep, and we tick a café off when it signs up to switch.
            </p>
            {crossed > 0 && (
              <p className="mx-auto mt-4 max-w-[64ch] text-[15px] font-bold">
                {NUMBER_WORDS[crossed] ?? crossed} of the {VICTORIA_CAFES.length} cafés on the board have signed up to switch so far, and they are the ones framed in yellow.
              </p>
            )}
          </div>
        </Reveal>
        <ul className="mt-10 grid grid-cols-3 border-l border-t-[3px] border-ink sm:grid-cols-4 md:grid-cols-6 xl:grid-cols-8" aria-label="Cafés in Greater Victoria on our board">
          {VICTORIA_CAFES.map((c, i) => (
            <li key={c.name} className={`relative flex aspect-[4/3] items-center justify-center border-b border-r border-ink px-1.5 pb-1 pt-5 text-center ${c.dark ? "bg-ink" : "bg-[#ffffff]"} ${c.switched ? "outline outline-[5px] -outline-offset-[5px] outline-highlight" : ""}`}>
              <span className={`tnum absolute left-1.5 top-1 text-[9px] ${c.dark ? "text-paper/70" : "text-stone"}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className={`absolute right-1.5 top-1.5 flex h-3 w-3 items-center justify-center border text-[10px] font-bold leading-none ${c.dark ? (c.switched ? "border-highlight bg-highlight text-ink" : "border-paper") : c.switched ? "border-ink bg-highlight" : "border-ink"}`} aria-hidden="true">
                {c.switched ? "✓" : ""}
              </span>
              {c.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.logo} alt={c.name} loading="lazy" className="absolute left-[12%] top-[24%] h-[60%] w-[76%] object-contain" />
              ) : (
                <span className={`t-heading !text-[clamp(12px,1.25vw,16px)] !leading-[1] `}>{c.name}</span>
              )}
              <span className="sr-only">{c.switched ? ", signed up to switch" : ", not yet"}</span>
            </li>
          ))}
          <li className="col-span-3 flex items-center justify-center border-b border-r border-ink bg-ink p-3 text-center sm:col-span-2">
            <a href={`mailto:${site.email}?subject=Put%20our%20caf%C3%A9%20on%20the%20board`} className="text-[13px] font-bold !text-paper underline underline-offset-4">
              Not on the board? Tell us and we&rsquo;ll add you.
            </a>
          </li>
        </ul>
        <p className="mt-4 max-w-[60ch] text-[14px] leading-[1.5] text-stone">
          If you run one of these cafés and want to sign up to switch, or would rather not be on the board, email <a href={`mailto:${site.email}`} className="font-bold underline underline-offset-4">{site.email}</a>.
        </p>
      </section>

      {/* The three street interviews from the Inner Harbour, before Sulli's note (user, 2026-12-23). */}
      <section className="pb-14 md:pb-24" aria-labelledby="asked-h">
        <Reveal>
          <div className="text-center">
            <p className="t-label">On the Inner Harbour</p>
            <h2 id="asked-h" className="t-section mx-auto mt-7 max-w-[22ch] md:mt-10">We asked Victoria.</h2>
            <p className="mx-auto mt-7 max-w-[60ch] text-[18px] leading-[1.45] md:text-[20px]">
              We stood on the Inner Harbour and asked {SURVEY_N} people whether they would pay 15&cent; more for their coffee if the cup had no microplastics and composted at home, and {SURVEY[0][0]}% of them said yes. Here are three of them, so tap one to play and turn your sound on.
            </p>
          </div>
        </Reveal>
        <div className="mx-auto mt-10 max-w-[980px]">
          <ClipRow items={INTERVIEWS} cols={3} label="Street interviews" />
        </div>
      </section>

      {/* The closing: a message from Sulli, co-founder, in place of the two portraits that sat above the board (user, 2026-12-23).
          The words are Sulli's own (pasted 2026-12-23), with typos fixed and two facts matched to the page's sources. */}
      <section className="pb-14 md:pb-24" aria-labelledby="letter-h">
        <Reveal>
          <div className="bg-paper-light p-6 md:p-12 lg:p-16">
            <div className="mx-auto max-w-[58ch]">
              <div className="flex items-center gap-4">
                {/* A small round portrait (user, 2026-12-23), the one round thing on a square page. */}
                <div className="relative h-16 w-16 shrink-0 overflow-hidden !rounded-full bg-[#ffffff] md:h-[72px] md:w-[72px]">
                  <Image src={sulli.photo} alt={sulli.alt} fill quality={90} sizes="72px" className="object-cover object-top" />
                </div>
                <p id="letter-h" className="t-label">A message from Sulli, co-founder</p>
              </div>
              <div className="mt-5 space-y-5 text-[18px] leading-[1.55] md:text-[20px]">
                <p>
                  We started Made to Disappear because we were tired and frustrated with how deceptive most cup suppliers are when it comes to compostability and health.
                </p>
                <p>
                  Before we started this journey we thought it was wonderful that there were &ldquo;compostable&rdquo; coffee cups (PLA) that cafés were serving, but once you look one layer deeper you find out that the cups must be industrially composted to even have a chance at breaking down. If the cup doesn&rsquo;t make it to one of those facilities, and Victoria&rsquo;s compost program doesn&rsquo;t take them, it takes just as long as regular plastic.
                </p>
                <p>
                  Worse than that, the &ldquo;compostable&rdquo; cups release 3.6 times more microplastics into your coffee than regular plastic-lined cups.
                </p>
                <p>
                  Microplastics have become a huge concern in my life recently and something I have been very conscious of avoiding wherever I can, because I want to live a long, healthy life and protect my future children, and even my grandchildren, from having any health complications.
                </p>
                <p>
                  Our mission with MTD is to give you all a cup that you can trust is not harming you or the environment. We want to make people healthier and protect them from the effects of microplastics that we believe will come out in the future.
                </p>
                <p>
                  We believe the things you use every single day should not be quietly taking away from your health. A cup should do its job for the 20 minutes you need it and then disappear, not stay in the ground for hundreds of years or stay in your body.
                </p>
                <p>
                  I think one day people will look back at what we used to drink out of the same way we look back at smoking on airplanes, and I want us to be on the right side of that.
                </p>
              </div>
              {/* Sulli's own signature (supplied 2026-12-23), cut out of its paper ground. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/sulli-signature.png" alt="Sulli's signature" width={270} height={191} className="mt-7 h-[84px] w-auto" />
              <p className="mt-2 text-[14px]">
                <span className="font-bold">{sulli.name}</span>, {sulli.role} &middot;{" "}
                <a href={`mailto:${site.email}`} className="underline underline-offset-4">{site.email}</a>
              </p>
            </div>
          </div>
        </Reveal>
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
