import Link from "next/link";
import Image from "next/image";
import { getCatalog } from "@/lib/catalog/queries";
import { site } from "@/lib/site";
import { pageMeta, faqLd, SITE_DESCRIPTION } from "@/lib/seo";
import { homeFaq } from "@/lib/faq";
import { JsonLd } from "@/components/JsonLd";
import { ProductCard } from "@/components/ProductCard";
import { Reveal, RevealGroup } from "@/components/Reveal";
import { Claim, SHOW_UNVERIFIED } from "@/components/Claim";
import { DecomposeVideo } from "@/components/DecomposeVideo";
import { NotifyForm } from "@/components/NotifyForm";
import { Wordmark } from "@/components/Wordmark";
import { PlaVsPha } from "@/components/PlaVsPha";
import { CAFES, CAFES_MIN, CAFES_SWITCHED, FOUNDERS, FOUNDER_VIDEO, LINES } from "@/data/site";
import { v } from "@/lib/asset-version";

export const metadata = pageMeta({
  title: `${site.name} | Home-compostable cups for Victoria cafés`,
  description: SITE_DESCRIPTION,
  path: "/",
});

/*
 * Home page in the order the brief sets (section 6): problem, mission, proof,
 * product, café pitch, founders, action. Poster headlines in the condensed
 * face, the highlighter under the hero and mission headlines only, one moss
 * band around the decomposition clip, everything else on paper.
 */

const PROBLEM = [
  { src: "/media/then-what.jpg", alt: "A heap of used takeaway cups piled against a brick wall under the words Then what?" },
  { src: "/media/where-throw.jpg", alt: "A phone on a café table with the message Where should I throw this?, next to a lidded cup" },
  { src: "/media/tastes-nice.jpg", alt: "A man on a Victoria street carrying a tall stack of takeaway cups, with the words Tastes nice. But what next?" },
];

export default async function HomePage() {
  const catalog = await getCatalog();
  const { categories, products } = catalog;
  const faq = homeFaq(catalog);
  const catBySlug = new Map(categories.map((c) => [c.slug, c]));
  const sorted = [...categories].sort((a, b) => a.sortOrder - b.sortOrder);
  const live = products
    .filter((p) => p.status === "live" && catBySlug.get(p.categorySlug)?.status === "live")
    .sort((a, b) => (catBySlug.get(a.categorySlug)?.sortOrder ?? 9) - (catBySlug.get(b.categorySlug)?.sortOrder ?? 9) || a.sortOrder - b.sortOrder);
  const comingSoon = sorted.filter((c) => c.status !== "live");
  const showCounter = CAFES_SWITCHED >= CAFES_MIN;

  return (
    <div className="mx-auto max-w-7xl px-4">
      {/* 6.1 hero: the headline fills the width, the highlighter under the last line, two buttons, the logo bottom-left. */}
      <section className="hero-in relative flex min-h-[calc(100dvh-72px)] flex-col justify-center py-10 md:py-16">
        <h1 className="t-hero max-w-[11ch]">
          The Garden City has a cup <span className="hl">problem.</span>
        </h1>
        <p className="mt-10 max-w-[40ch] text-[18px] leading-[1.45] md:text-[21px]">{LINES.heroSub}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/cafes#inquiry" className="btn btn-primary btn-lg">
            Switch your café
          </Link>
          <a href="#disappear" className="btn btn-outline btn-lg">
            Watch it disappear
          </a>
        </div>
        <div className="mt-auto pt-12">
          <Wordmark className="h-5" />
        </div>
      </section>

      {/* 6.2 the problem: three photographs with a line under each. */}
      <section className="mt-6 md:mt-10" aria-labelledby="problem">
        <Reveal>
          <h2 id="problem" className="t-section max-w-[12ch]">
            Then what?
          </h2>
        </Reveal>
        <RevealGroup className="mt-8 grid gap-5 md:grid-cols-3" itemClassName="h-full" step={0.1}>
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden bg-paper-light">
              <Image src={v(PROBLEM[0].src)} alt={PROBLEM[0].alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-3 text-[16px] leading-[1.45] text-ink">
              Victoria gets through a lot of takeaway cups. <Claim verified={false}>Thousands a day.</Claim>
              {SHOW_UNVERIFIED ? null : " We're counting."}
            </figcaption>
          </figure>
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden bg-paper-light">
              <Image src={v(PROBLEM[1].src)} alt={PROBLEM[1].alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-3 text-[16px] leading-[1.45] text-ink">
              Most say &ldquo;compostable.&rdquo; <Claim verified={false}>Most need an industrial facility that Victoria&rsquo;s curbside compost doesn&rsquo;t send them to.</Claim>
              {SHOW_UNVERIFIED ? null : " Most need an industrial facility to break down."}
            </figcaption>
          </figure>
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden bg-paper-light">
              <Image src={v(PROBLEM[2].src)} alt={PROBLEM[2].alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-3 text-[16px] leading-[1.45] text-ink">So they end up in the dump. Or on Fort Street.</figcaption>
          </figure>
        </RevealGroup>
      </section>

      {/* 6.3 watch it disappear: the one dark band, the clip at 4:5. */}
      <section id="disappear" className="bleed band-moss mt-16 scroll-mt-20 md:mt-24" aria-labelledby="disappear-h">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-[1fr_1fr] md:items-center md:gap-14 md:py-24">
          <Reveal>
            <h2 id="disappear-h" className="t-section max-w-[9ch]">
              No cup left <span className="hl">behind.</span>
            </h2>
            <p className="mt-6 max-w-[42ch] text-[18px] leading-[1.45] md:text-[20px]">
              PHA is made by microbes and eaten by microbes. In a home compost, our cup goes back to soil. <Claim verified={false}>Within a year, which is what the home-compost certification tests for.</Claim>
            </p>
            <p className="mt-5 max-w-[42ch] text-[14px] leading-[1.5] text-paper/85">Shown sped up. Breaks down in home compost conditions, so please don&rsquo;t litter.</p>
            <p className="mt-7">
              <Link href="/why-pha" className="btn btn-outline">
                Why PHA
              </Link>
            </p>
          </Reveal>
          <div className="mx-auto w-full max-w-[460px]">
            <DecomposeVideo mp4="/media/decompose.mp4" webm="/media/decompose.webm" poster="/media/decompose-poster.jpg" />
          </div>
        </div>
      </section>

      {/* 6.4 PLA vs PHA, the 15-second version. */}
      <section className="mt-16 md:mt-24" aria-labelledby="pla-pha">
        <Reveal>
          <h2 id="pla-pha" className="t-section max-w-[22ch]">
            PLA vs PHA. The 15-second version.
          </h2>
        </Reveal>
        <Reveal className="mt-8">
          <PlaVsPha />
        </Reveal>
        <p className="mt-5 text-[16px]">
          <Link href="/why-pha" className="font-bold underline underline-offset-4">
            The full explanation →
          </Link>
        </p>
      </section>

      {/* 6.5 for cafés: we're the Gore-Tex, you're the brand. */}
      <section className="mt-16 grid gap-8 md:mt-24 md:grid-cols-2 md:items-center md:gap-14" aria-labelledby="cafes-h">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden bg-paper-light">
            <Image src={v("/media/cup-sky-trees.jpg")} alt="A hand holding a cup up to the sky, base first, with the small made to disappear mark on the bottom" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        </Reveal>
        <Reveal>
          <p className="t-label">For cafés</p>
          <h2 id="cafes-h" className="t-section mt-3 max-w-[14ch]">
            Your brand on the side. Ours on the bottom.
          </h2>
          <p className="mt-6 max-w-[44ch] text-[18px] leading-[1.45]">{LINES.cafePromise}</p>
          <ol className="mt-6 max-w-[44ch] space-y-3 border-t border-line pt-5 text-[16px] leading-[1.45]">
            <li className="flex gap-4">
              <span className="t-label pt-1 tnum">01</span>
              <span>Ask us for pricing. We quote by the case and we reply within a day.</span>
            </li>
            {SHOW_UNVERIFIED ? (
              <Claim verified={false} as="li" className="flex gap-4">
                <span className="t-label pt-1 tnum">02</span>
                <span>Local supply out of Victoria.</span>
              </Claim>
            ) : null}
            <li className="flex gap-4">
              <span className="t-label pt-1 tnum">{SHOW_UNVERIFIED ? "03" : "02"}</span>
              <span>We help you tell customers: a counter sign and a social post template come with your first case.</span>
            </li>
          </ol>
          <p className="mt-7">
            <Link href="/cafes#inquiry" className="btn btn-primary">
              Switch your café →
            </Link>
          </p>
        </Reveal>
      </section>

      {/* 6.6 the Victoria counter: only once five cafés have switched; the mission line always. */}
      <section className="poster mt-16 p-6 md:mt-24 md:p-12" aria-labelledby="mission">
        {showCounter ? (
          <Reveal>
            <h2 id="mission" className="t-section max-w-[12ch]">
              {CAFES_SWITCHED} Victoria cafés have switched.
            </h2>
            {CAFES.length ? (
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[16px] font-bold">
                {CAFES.map((c) => (
                  <li key={c.name}>{c.href ? <a href={c.href}>{c.name}</a> : c.name}</li>
                ))}
              </ul>
            ) : null}
            <p className="mt-6 max-w-[40ch] text-[18px] leading-[1.45]">{LINES.mission}</p>
          </Reveal>
        ) : (
          <Reveal>
            <p className="t-label">The plan</p>
            <h2 id="mission" className="t-section mt-3 max-w-[14ch]">
              {LINES.mission}
            </h2>
          </Reveal>
        )}
      </section>

      {/* 6.7 products: the whole range from day one, with its status. */}
      <section className="mt-16 md:mt-24" aria-labelledby="range">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="range" className="t-section">
              The range.
            </h2>
            <Link href="/products" className="btn btn-outline">
              Full catalogue
            </Link>
          </div>
        </Reveal>
        <RevealGroup className="mt-8 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4" itemClassName="h-full" step={0.06}>
          {[
          ...live.map((p) => (
            <ProductCard key={p.sku} product={p} categoryName={catBySlug.get(p.categorySlug)?.name.toLowerCase()} />
          )),
          ...comingSoon.map((c) => (
            <article key={c.slug} className="relative aspect-[2/3] overflow-hidden border border-line bg-paper-light p-4 text-ash" aria-label={`${c.name}, coming soon`}>
              <p className="t-label !text-ash">{c.name}</p>
              <span className="chip mt-2 inline-block border-ash text-ash">Coming soon</span>
              {/* Absolutely placed so the drawing can never set the tile's height (it set the whole grid row once). */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.lineDrawing} alt="" width={200} height={200} className="pointer-events-none absolute inset-x-[22%] top-[28%] h-[40%] w-[56%] object-contain opacity-30 grayscale" loading="lazy" />
              <p className="absolute inset-x-4 bottom-4 text-[13px] leading-[1.4]">Same material. Not yet.</p>
            </article>
          )),
          ]}
        </RevealGroup>
      </section>

      {/* 6.8 founders */}
      <section className="mt-16 grid gap-8 md:mt-24 md:grid-cols-2 md:items-center md:gap-14" aria-labelledby="founders-h">
        <Reveal>
          {FOUNDER_VIDEO ? (
            <DecomposeVideo mp4={FOUNDER_VIDEO.mp4} webm={FOUNDER_VIDEO.webm} poster={FOUNDER_VIDEO.poster} className="!bg-paper-light" />
          ) : (
            <div className="relative aspect-[4/5] overflow-hidden border border-line bg-paper-light">
              <Image src={v("/media/sweatshirt.jpg")} alt="A person in a made to disappear sweatshirt holding three cups in front of their face" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover opacity-60" />
              <p className="absolute inset-x-0 bottom-0 bg-paper px-4 py-3 text-[13px] font-bold uppercase tracking-[0.15em]">Founder video coming.</p>
            </div>
          )}
        </Reveal>
        <Reveal>
          <h2 id="founders-h" className="t-section max-w-[9ch]">
            Two locals. One cup problem.
          </h2>
          <p className="mt-6 max-w-[42ch] text-[18px] leading-[1.45]">{LINES.founders}</p>
          <ul className="mt-8 grid grid-cols-2 gap-4">
            {FOUNDERS.map((f) => (
              <li key={f.name}>
                <div className="relative aspect-[4/5] overflow-hidden bg-paper-light">
                  <Image src={f.photo} alt={f.alt} fill quality={90} sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" style={{ filter: "grayscale(1) contrast(1.05)" }} />
                </div>
                <p className="mt-2 text-[15px] font-bold">
                  {f.first}, {f.age}
                </p>
                <p className="text-[13px] text-stone">{f.role}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link href="/about" className="font-bold underline underline-offset-4">
              Our story →
            </Link>
          </p>
        </Reveal>
      </section>

      {/* 6.9 closing: the pocket cup, the one handwritten line, two actions. */}
      <section className="bleed mt-16 md:mt-24" aria-labelledby="closing">
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-[4/5] bg-paper-light md:aspect-auto md:min-h-[640px]">
            <Image src={v("/media/pocket-cup.jpg")} alt="A lidded cup in the back pocket of a pair of jeans, with don't worry, we got you written on the side" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-center px-4 py-12 md:px-16 md:py-20">
            <h2 id="closing" className="t-hand max-w-[12ch]">
              {LINES.weGotYou}
            </h2>
            <p className="mt-5 max-w-[40ch] text-[17px] leading-[1.45]">Switch your café, or get one email when the first cups land in Victoria.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/cafes#inquiry" className="btn btn-primary btn-lg">
                Switch your café
              </Link>
            </div>
            <div className="mt-6 max-w-sm">
              <p className="t-label">Get updates</p>
              <div className="mt-2">
                <NotifyForm categorySlug="all" compact buttonLabel="Get updates" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <JsonLd data={faqLd(faq)} />
    </div>
  );
}
