import Link from "next/link";
import Image from "next/image";
import { getCatalog } from "@/lib/catalog/queries";
import { site } from "@/lib/site";
import { pageMeta, faqLd, SITE_DESCRIPTION } from "@/lib/seo";
import { homeFaq } from "@/lib/faq";
import { JsonLd } from "@/components/JsonLd";
import { ProductCard } from "@/components/ProductCard";
import { Reveal, RevealGroup } from "@/components/Reveal";
import { DecomposeVideo } from "@/components/DecomposeVideo";
import { NotifyForm } from "@/components/NotifyForm";
import { PlaVsPha } from "@/components/PlaVsPha";
import { PostImage } from "@/components/PostImage";
import { PosterWall } from "@/components/PosterWall";
import { ClipRow } from "@/components/ClipRow";
import { PressLine } from "@/components/PressBand";
import { Wordmark } from "@/components/Wordmark";
import { INTERVIEWS, OUTTAKES } from "@/data/clips";
import { SURVEY } from "@/data/site";
import { CAFES, CAFES_MIN, CAFES_SWITCHED, FOUNDERS, FOUNDER_VIDEO, LINES } from "@/data/site";
import { post, RENDERABLE, TASTES_NICE_POSTER, THEN_WHAT_POSTER } from "@/data/posts";
import { v } from "@/lib/asset-version";

/** The 21:9 outpaint of poster g10 for the band under the hero (master docs/brand/posts/set2/10_latte-is-cute-ultrawide.png, made by
    widening the 16:9 outpaint beside it). Set to null to fall back to the whole 4:5 poster on its band. */
const HERO_WIDE: { src: string; ratio: string } | null = { src: "/media/posts/g10-ultrawide.jpg", ratio: "3168 / 1344" };

export const metadata = pageMeta({
  title: `${site.name} | Home-compostable coffee cups for cafés`,
  description: SITE_DESCRIPTION,
  path: "/",
});

/*
 * Home page in the brief's order (section 6), with the twelve campaign photos
 * placed as the photos addendum says: the poster line and logo are in each
 * image, so the images are shown whole and the headline lives in the alt text
 * and a visually hidden heading. Poster type elsewhere, the highlighter under
 * the mission and "From the street" lines, one moss band around the clip.
 */
function FounderTile({ f }: { f: (typeof FOUNDERS)[number] }) {
  return (
    <div>
      <div className="relative aspect-[4/5] overflow-hidden bg-paper-light">
        <Image src={f.photo} alt={f.alt} fill quality={90} sizes="(min-width: 1120px) 340px, (min-width: 768px) 30vw, 100vw" className="object-cover" style={{ filter: "grayscale(1) contrast(1.05)" }} />
      </div>
      <p className="mt-2 text-[15px] font-bold">
        {f.first}, {f.age}
      </p>
      <p className="text-[13px] text-stone">{f.role}</p>
    </div>
  );
}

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

  // Then what? The city has a problem; drink it, then wonder; then the pile (Greg's posters stand in for 02 and 05 here, user 2026-11-26).
  const heroPost = post("g10");
  const problem = [post("01"), TASTES_NICE_POSTER, THEN_WHAT_POSTER].filter((p): p is NonNullable<typeof p> => !!p);
  const captions: Record<string, React.ReactNode> = {
    "01": (
      <>
        Victoria runs on takeaway coffee, thousands of cups a day, and almost none of those cups go where the label says.
      </>
    ),
    "tastes-nice": (
      <>
        Most takeaway cups say compostable on the side, but most of them need an industrial facility to break down, and the Capital Region&rsquo;s food scraps program doesn&rsquo;t take them.
      </>
    ),
    "then-what": <>Most paper cups are lined with a thin layer of plastic so they hold liquid. That plastic is why they can&rsquo;t go in the compost, so they end up in the garbage. Or on Fort Street.</>,
  };
  const lookout = post("10");
  const hereToday = post("g03");
  const everyCup = post("g09");
  const mainCharacter = post("g05");
  // "Every takeaway cup in Victoria, made to disappear." | "Then the rest of Canada."
  const missionHalves = (() => {
    const i = LINES.mission.indexOf(". ");
    return i > 0 ? [LINES.mission.slice(0, i + 1), LINES.mission.slice(i + 2)] : [LINES.mission, ""];
  })();

  return (
    <div className="mx-auto max-w-7xl px-4">
      {/* 6.1 hero: the headline fills the width, the highlighter under the last line, two buttons, the logo bottom-left. The line is
          about the cup, not the city (Greg, 2026-11-27: social is about Victoria, the site hero has to work for someone arriving
          from anywhere); the Victoria message is the next section down. Photo 01 lives there, on the wall and in the share image. */}
      {/* The hero is the live headline again (user, 2026-11-27, after seeing the poster as the hero): the highlighter, the sub-line, two buttons, the logo bottom-left. */}
      <section className="relative flex flex-col justify-center py-14 md:min-h-[calc(100dvh-72px)] md:py-16" aria-label="What we make">
        <h1 className="t-hero max-w-[12ch]">
          A coffee cup that actually <span className="hl">composts.</span>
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
        <div className="mt-12 md:mt-auto md:pt-12">
          <Wordmark className="h-5" />
        </div>
      </section>

      <PressLine className="mt-6" />

      {/* The secondary, straight under the hero: "Your latte is cute. Your cup is a problem." edge to edge. From md it is the
          21:9 outpaint (the 16:9 one was too tall, user 2026-11-27); phones show the whole 4:5 poster on a band of its table
          colour. Nothing is cropped and nothing sits on top of it. */}
      <section className="bleed relative mt-10 bg-[#553f2b] md:mt-14" aria-label={heroPost?.headline}>
        {HERO_WIDE ? (
          <div className="relative hidden md:block" style={{ aspectRatio: HERO_WIDE.ratio }}>
            <Image src={v(HERO_WIDE.src)} alt={heroPost?.alt ?? ""} fill sizes="100vw" quality={75} className="object-cover" />
          </div>
        ) : null}
        {heroPost ? (
          <div className={HERO_WIDE ? "md:hidden" : undefined}>
            <PostImage post={heroPost} quality={90} sizes="100vw" className="mx-auto w-full !bg-transparent" />
          </div>
        ) : null}
      </section>

      {/* 6.2 the problem, told through Victoria: the secondary message under the universal hero, then three posters across (a swipe row on phones). */}
      <section className="mt-12 md:mt-20" aria-labelledby="problem">
        <Reveal>
          <p className="t-label">Starting in Victoria</p>
          <h2 id="problem" className="t-section mt-3 max-w-[14ch]">
            We&rsquo;re starting with our hometown.
          </h2>
          <p className="mt-5 max-w-[46ch] text-[18px] leading-[1.45]">{LINES.hometown}</p>
        </Reveal>
        <ul className="carousel -mx-4 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0" aria-label="The problem, in three pictures">
          {problem.map((p) => (
            <li key={p.id} className="w-[85%] shrink-0 snap-center md:w-auto">
              <PostImage post={p} sizes="(min-width: 1120px) 360px, (min-width: 768px) 33vw, 85vw" />
              <p className="mt-3 max-w-[48ch] text-[16px] leading-[1.45]">{captions[p.id]}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 6.2b we asked Victoria: the street interviews, with the city doing the talking. */}
      <section className="mt-16 md:mt-24" aria-labelledby="asked-h">
        <div className="grid gap-8 md:grid-cols-[1fr_2fr] md:items-center md:gap-14">
          <Reveal>
            <h2 id="asked-h" className="t-section max-w-[9ch]">
              We asked Victoria.
            </h2>
            <p className="mt-6 max-w-[38ch] text-[18px] leading-[1.45]">Would you pay 15&cent; more for your coffee if the cup composted at home and had no microplastics?</p>
            <p className="mt-4 max-w-[38ch] text-[18px] leading-[1.45]">167 people answered. 98% said yes. So this is not us telling you what the city wants. This is the city telling you.</p>
            <ul className="mt-6 grid max-w-[38ch] grid-cols-3 gap-4 border-t border-line pt-4" aria-label="What 167 people said">
              {SURVEY.map(([n, label]) => (
                <li key={label}>
                  <p className="text-[28px] font-bold leading-none tracking-[-0.03em] tnum md:text-[32px]">{n}%</p>
                  <p className="mt-1.5 text-[13px] leading-[1.4] text-stone">{label}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-[38ch] text-[14px] leading-[1.5] text-stone">Tap one to play. Turn your sound on.</p>
          </Reveal>
          <ClipRow items={INTERVIEWS} cols={3} label="Street interviews" />
        </div>
      </section>

      {/* 6.3 watch it disappear: the one dark band, the clip, and "Here today. Gone later." beside it. */}
      <section id="disappear" className="bleed band-moss mt-16 scroll-mt-20 md:mt-24" aria-labelledby="disappear-h">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-[1.1fr_1fr_1fr] md:items-center md:gap-10 md:py-24">
          <Reveal>
            <h2 id="disappear-h" className="t-section max-w-[9ch]">
              No cup left <span className="hl">behind.</span>
            </h2>
            <p className="mt-6 max-w-[42ch] text-[18px] leading-[1.45] md:text-[20px]">
              PHA is made by microbes and eaten by microbes, so in a home compost our cup goes back to soil, and the home-compost certification requires the material to break down within twelve months.
            </p>
            <p className="mt-5 max-w-[42ch] text-[14px] leading-[1.5] text-paper/85">This is sped up. The cup breaks down in home compost conditions, so please don&rsquo;t litter.</p>
            <p className="mt-7">
              <Link href="/why-pha" className="btn btn-outline">
                Why PHA
              </Link>
            </p>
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

      {/* 6.4 PLA vs PHA, the 15-second version, with "I'm compostable. Every cup, ever." beside the table. */}
      <section className="mt-16 md:mt-24" aria-labelledby="pla-pha">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-start md:gap-14">
          <div>
            <Reveal>
              <h2 id="pla-pha" className="t-section max-w-[16ch]">
                PLA vs PHA. The 15-second version.
              </h2>
            </Reveal>
            <Reveal className="mt-8">
              <PlaVsPha />
            </Reveal>
            <p className="mt-5 text-[16px]">
              <Link href="/why-pha" className="font-bold underline underline-offset-4">
                The full explanation &rarr;
              </Link>
            </p>
          </div>
          {everyCup ? (
            <Reveal className="md:self-center">
              <PostImage post={everyCup} sizes="(min-width: 1120px) 400px, (min-width: 768px) 36vw, 100vw" className="mx-auto max-w-[420px]" />
            </Reveal>
          ) : null}
        </div>
      </section>

      {/* 6.5 for cafés: "Main character. Short lifespan." (the base mark held up to the sky) beside the pitch. */}
      <section className="mt-16 grid gap-8 md:mt-24 md:grid-cols-2 md:items-center md:gap-14" aria-labelledby="cafes-h">
        <Reveal>
          {mainCharacter ? (
            <PostImage post={mainCharacter} sizes="(min-width: 768px) 50vw, 100vw" />
          ) : (
            <div className="relative aspect-[4/5] overflow-hidden bg-paper-light">
              <Image src={v("/media/cup-sky-trees.jpg")} alt="A hand holding a cup up to the sky, base first, with the small made to disappear mark on the bottom" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
          )}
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
              <span>Ask us for pricing and we will quote by the case and reply within a day.</span>
            </li>
            <li className="flex gap-4">
              <span className="t-label pt-1 tnum">02</span>
              <span>Local supply out of Victoria.</span>
            </li>
            <li className="flex gap-4">
              <span className="t-label pt-1 tnum">03</span>
              <span>We help you tell your customers, with a counter sign and a social post template that come with your first case.</span>
            </li>
          </ol>
          <p className="mt-7">
            <Link href="/cafes#inquiry" className="btn btn-primary">
              Switch your café →
            </Link>
          </p>
        </Reveal>
      </section>

      {/* 6.6 the plan: from md the lookout photo, outpainted to 16:9 so the whole picture stays in frame (Higgsfield, master
          docs/brand/posts/10_no-cup-left-behind-wide.png), runs full width at its own ratio with the mission set bottom-left over
          the dark trees (the user asked for the text on the image and for the full image, 2026-11-26). Phones get the whole 4:5
          photo, then the headline on paper. */}
      <section className="bleed relative mt-16 md:mt-24" aria-labelledby="mission">
        {lookout ? (
          <div className="relative hidden aspect-[2752/1536] md:block">
            <Image src={v("/media/posts/10_no-cup-left-behind-wide.jpg")} alt={lookout.alt} fill sizes="100vw" quality={75} className="object-cover" />
          </div>
        ) : null}
        <div className={`mx-auto max-w-7xl px-4 ${lookout ? "md:absolute md:inset-x-0 md:bottom-0" : ""}`}>
          {lookout ? (
            <div className="-mx-4 md:hidden">
              <PostImage post={lookout} sizes="100vw" />
            </div>
          ) : null}
          <div className="py-10 md:pb-14 md:pt-0">
            {showCounter ? (
              <Reveal>
                <h2 id="mission" className="t-section max-w-[12ch] md:!text-[clamp(40px,4.4vw,72px)] md:!text-paper">
                  {CAFES_SWITCHED} Victoria cafés are switching.
                </h2>
                {CAFES.length ? (
                  <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[16px] font-bold md:text-paper">
                    {CAFES.map((c) => (
                      <li key={c.name}>{c.href ? <a href={c.href}>{c.name}</a> : c.name}</li>
                    ))}
                  </ul>
                ) : null}
                <p className="mt-6 max-w-[40ch] text-[18px] leading-[1.45] md:text-paper">{LINES.mission}</p>
              </Reveal>
            ) : (
              <Reveal>
                {/* Two halves on the photo: Victoria at the left, the rest of Canada at the right, so the line reads across the view (user, 2026-11-26). */}
                <p className="t-label md:!text-paper/80">The plan</p>
                <h2 id="mission" className="t-section mt-3 max-w-[16ch] md:mt-4 md:flex md:max-w-none md:items-end md:justify-between md:gap-8 md:!text-paper md:!text-[clamp(44px,5vw,84px)]">
                  <span className="md:block md:max-w-[9ch]">{missionHalves[0]}</span>{" "}
                  <span className="md:block md:max-w-[8ch] md:text-right">{missionHalves[1]}</span>
                </h2>
              </Reveal>
            )}
          </div>
        </div>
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
            ...live.map((p) => <ProductCard key={p.sku} product={p} categoryName={catBySlug.get(p.categorySlug)?.name.toLowerCase()} />),
            ...comingSoon.map((c) => (
              <article key={c.slug} className="relative aspect-[2/3] overflow-hidden border border-line bg-paper-light p-4 text-ash" aria-label={`${c.name}, coming soon`}>
                <p className="t-label !text-ash">{c.name}</p>
                <span className="chip mt-2 inline-block border-ash text-ash">Coming soon</span>
                {/* Absolutely placed so the drawing can never set the tile's height (it set the whole grid row once). */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.lineDrawing} alt="" width={200} height={200} className="pointer-events-none absolute inset-x-[22%] top-[28%] h-[40%] w-[56%] object-contain opacity-30 grayscale" loading="lazy" />
                <p className="absolute inset-x-4 bottom-4 text-[13px] leading-[1.4]">We&rsquo;re working on these and will add them here when they&rsquo;re ready.</p>
              </article>
            )),
          ]}
        </RevealGroup>
      </section>

      {/* 6.8 founders: Sulli, then the headline and the line between the two portraits, then Jack (user, 2026-11-26).
          The founder video, once it exists, goes beneath the row. Phones put the text first. */}
      <section className="mt-16 md:mt-24" aria-labelledby="founders-h">
        <div className="grid gap-6 md:grid-cols-[1fr_1.15fr_1fr] md:items-center md:gap-10">
          <Reveal className="order-2 md:order-1">
            <FounderTile f={FOUNDERS[0]} />
          </Reveal>
          <Reveal className="order-1 md:order-2 md:px-2 md:text-center">
            <h2 id="founders-h" className="t-section md:mx-auto md:max-w-[9ch]">
              Two locals. One cup problem.
            </h2>
            <p className="mt-6 max-w-[34ch] text-[18px] leading-[1.45] md:mx-auto md:max-w-[30ch]">{LINES.founders}</p>
            <p className="mt-6">
              <Link href="/about" className="font-bold underline underline-offset-4">
                Our story &rarr;
              </Link>
            </p>
          </Reveal>
          <Reveal className="order-3">
            <FounderTile f={FOUNDERS[1]} />
          </Reveal>
        </div>
        {FOUNDER_VIDEO ? (
          <div className="mx-auto mt-10 max-w-3xl">
            <DecomposeVideo mp4={FOUNDER_VIDEO.mp4} webm={FOUNDER_VIDEO.webm} poster={FOUNDER_VIDEO.poster} className="!bg-paper-light" />
          </div>
        ) : null}
      </section>

      {/* 6.9 closing: the text exchange photo (generated, user 2026-11-27; it replaced the pocket cup), the one handwritten line, two actions. */}
      <section className="bleed mt-16 md:mt-24" aria-labelledby="closing">
        <div className="grid md:grid-cols-[min(42vw,600px)_1fr]">
          <div className="relative aspect-[4/5] bg-paper-light">
            <Image src={v("/media/we-got-you-text.jpg")} alt="A hand holding a phone at a café table beside a paper cup. The text sent reads: I need a cup that actually composts. The reply from made to disappear reads: Don't worry, we got you." fill sizes="(min-width: 768px) 600px, 100vw" quality={90} className="object-cover" />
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

      {/* 6.9b around Victoria: every post that may render, pasted on the wall (the heading was "From the street." until 2026-11-27). */}
      <section className="mt-16 md:mt-24" aria-labelledby="street-h">
        <Reveal>
          <h2 id="street-h" className="t-section max-w-[10ch]">
            Around <span className="hl">Victoria.</span>
          </h2>
        </Reveal>
        <div className="mt-8">
          <PosterWall posts={RENDERABLE} />
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-[1fr_2fr] md:items-center md:gap-14">
          <Reveal>
            <h3 className="t-page">A couple more clips.</h3>
            <p className="mt-4 max-w-[36ch] text-[17px] leading-[1.45]">These didn&rsquo;t fit anywhere else but we like them, so turn your sound on.</p>
          </Reveal>
          <div className="md:max-w-[560px]">
            <ClipRow items={OUTTAKES} cols={2} label="Outtakes" />
          </div>
        </div>
        {site.social[0] ? (
          <p className="mt-8 text-[16px]">
            <a href={site.social[0].url} className="font-bold underline underline-offset-4" rel="me noopener" target="_blank">
              Follow along on Instagram →
            </a>
          </p>
        ) : null}
      </section>

      <JsonLd data={faqLd(faq)} />
    </div>
  );
}
