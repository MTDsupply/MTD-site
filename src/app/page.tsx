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
import { PlaVsPha } from "@/components/PlaVsPha";
import { PostImage } from "@/components/PostImage";
import { PosterWall } from "@/components/PosterWall";
import { StreetInterviews } from "@/components/StreetInterviews";
import { INTERVIEWS } from "@/data/interviews";
import { CAFES, CAFES_MIN, CAFES_SWITCHED, FOUNDERS, FOUNDER_VIDEO, LINES } from "@/data/site";
import { post, RENDERABLE } from "@/data/posts";
import { v } from "@/lib/asset-version";

export const metadata = pageMeta({
  title: `${site.name} | Home-compostable cups for Victoria cafés`,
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

  const hero = post("01");
  // Then what? Drink it, then wonder; then the lining answers the question.
  const problem = [post("02"), post("05")].filter((p): p is NonNullable<typeof p> => !!p);
  const captions: Record<string, React.ReactNode> = {
    "02": (
      <>
        Most takeaway cups say &ldquo;compostable.&rdquo; <Claim verified={false}>Most need an industrial facility that Victoria&rsquo;s curbside compost doesn&rsquo;t send them to.</Claim>
        {SHOW_UNVERIFIED ? null : " Most need an industrial facility to break down."}
      </>
    ),
    "05": <>Every paper cup has a thin lining so it holds liquid. In most cups it is plastic. So the cup ends up in the dump. Or on Fort Street.</>,
  };
  const bottom = post("04");
  const boiled = post("06");
  const street = [post("08"), post("09")].filter((p): p is NonNullable<typeof p> => !!p);
  const scrap = { big: post("07"), mid: post("10"), small: post("03") };
  const closing = post("11");

  return (
    <div className="mx-auto max-w-7xl px-4">
      {/* 6.1 hero: photo 01 carries the headline and fills the hero height, whole, edge to edge on the left; the h1 is for readers and search. */}
      <section className="hero-in bleed grid md:min-h-[calc(100dvh-72px)] md:grid-cols-[auto_1fr]">
        <h1 className="sr-only">{LINES.cupProblem}</h1>
        {hero ? <PostImage post={hero} sizes="(min-width: 768px) 80vh, 100vw" priority quality={65} className="hero-fig w-full md:h-[calc(100dvh-72px)] md:max-h-[1000px] md:w-auto md:max-w-[60vw]" /> : null}
        <div className="flex items-center bg-paper-light px-4 py-10 md:px-12 md:py-16 lg:px-20">
          <div>
            <p className="max-w-[26ch] text-[20px] leading-[1.4] md:text-[26px] lg:text-[30px]">{LINES.heroSub}</p>
            <div className="mt-7 flex flex-wrap gap-3 md:mt-10">
              <Link href="/cafes#inquiry" className="btn btn-primary btn-lg">
                Switch your café
              </Link>
              <a href="#disappear" className="btn btn-outline btn-lg">
                Watch it disappear
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6.2 the problem: two posters side by side (a swipe row on phones). */}
      <section className="mt-12 md:mt-20" aria-labelledby="problem">
        <Reveal>
          <h2 id="problem" className="t-section max-w-[12ch]">
            Then what?
          </h2>
        </Reveal>
        <ul className="carousel -mx-4 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0" aria-label="The problem, in two pictures">
          {problem.map((p) => (
            <li key={p.id} className="w-[85%] shrink-0 snap-center md:w-auto">
              <PostImage post={p} sizes="(min-width: 1120px) 550px, (min-width: 768px) 50vw, 85vw" />
              <p className="mt-3 max-w-[48ch] text-[16px] leading-[1.45]">{captions[p.id]}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 6.2b we asked Victoria: the street interviews, with the city doing the talking. */}
      <section className="mt-16 md:mt-24" aria-labelledby="asked-h">
        <div className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-14">
          <Reveal>
            <p className="t-label">Market research</p>
            <h2 id="asked-h" className="t-section mt-3 max-w-[9ch]">
              We asked Victoria.
            </h2>
            <p className="mt-6 max-w-[38ch] text-[18px] leading-[1.45]">One sign. One cooler of freezies. Four questions. Would you pay 15&cent; more for a cup that composts at home?</p>
            <p className="mt-4 max-w-[38ch] text-[18px] leading-[1.45]">Victoria said yes. Then asked for a freezie. So this is not us telling you what the city wants. This is the city telling you.</p>
            <p className="mt-4 max-w-[38ch] text-[14px] leading-[1.5] text-stone">Tap a clip. Sound on.</p>
          </Reveal>
          <StreetInterviews items={INTERVIEWS} />
        </div>
      </section>

      {/* 6.3 watch it disappear: the one dark band, the clip, and the cup with no bottom beside it. */}
      <section id="disappear" className="bleed band-moss mt-16 scroll-mt-20 md:mt-24" aria-labelledby="disappear-h">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-[1.1fr_1fr_1fr] md:items-center md:gap-10 md:py-24">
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
          {bottom ? (
            <div className="mx-auto w-full max-w-[460px]">
              <PostImage post={bottom} sizes="(min-width: 768px) 30vw, 100vw" className="!bg-moss" />
              <p className="mt-3 text-[15px] leading-[1.5] text-paper/85">Into the compost. That&rsquo;s where.</p>
            </div>
          ) : null}
        </div>
      </section>

      {/* 6.4 PLA vs PHA, the 15-second version, with the boiling test beside it. */}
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
          {boiled ? (
            <Reveal className="md:pt-2">
              <PostImage post={boiled} sizes="(min-width: 1120px) 400px, (min-width: 768px) 36vw, 100vw" className="mx-auto max-w-[420px]" />
              <p className="mx-auto mt-3 max-w-[420px] text-[15px] leading-[1.5]">
                Hot cups, built for hot coffee. The difference is what happens after.{" "}
                <Claim verified={false}>We test our own cups. Hot coffee, boiling water, the lot.</Claim>
              </p>
            </Reveal>
          ) : null}
        </div>
      </section>

      {/* 6.5 for cafés: calm, the cup-base image, no campaign photo. */}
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

      {/* 6.6 the Victoria counter and mission; the Legislature photos only once consent is confirmed. */}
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
        {street.length === 2 ? (
          <div className="mt-10">
            <div className="grid grid-cols-2 gap-4">
              {street.map((p) => (
                <PostImage key={p.id} post={p} sizes="(min-width: 768px) 40vw, 50vw" />
              ))}
            </div>
            <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.45]">We stood outside the Legislature with a cooler of freezies and asked people about their cups.</p>
          </div>
        ) : null}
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
                <p className="absolute inset-x-4 bottom-4 text-[13px] leading-[1.4]">Same material. Not yet.</p>
              </article>
            )),
          ]}
        </RevealGroup>
      </section>

      {/* 6.8 founders: photo 07 stands in for the video until it exists, then the lookout and the garage. */}
      <section className="mt-16 md:mt-24" aria-labelledby="founders-h">
        <div className="grid gap-10 md:grid-cols-2 md:items-start md:gap-14">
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
          <div>
            {FOUNDER_VIDEO ? (
              <DecomposeVideo mp4={FOUNDER_VIDEO.mp4} webm={FOUNDER_VIDEO.webm} poster={FOUNDER_VIDEO.poster} className="!bg-paper-light" />
            ) : scrap.big ? (
              <PostImage post={scrap.big} sizes="(min-width: 1120px) 540px, (min-width: 768px) 50vw, 100vw" />
            ) : (
              <div className="flex aspect-[4/5] items-end border border-line bg-paper-light p-4">
                <p className="text-[13px] font-bold uppercase tracking-[0.15em]">Founder video coming.</p>
              </div>
            )}
          </div>
        </div>
        {/* the scrapbook: the lookout over Victoria and the garage, offset, the garage leaning */}
        {scrap.mid || scrap.small ? (
          <div className="mt-10 grid grid-cols-12 gap-4 md:mt-14">
            {scrap.mid ? <PostImage post={scrap.mid} sizes="(min-width: 768px) 40vw, 60vw" className="col-span-7 md:col-span-5" /> : null}
            {scrap.small ? <PostImage post={scrap.small} sizes="(min-width: 768px) 28vw, 40vw" className="col-span-5 mt-10 rotate-[2.5deg] md:col-span-4 md:col-start-7 md:mt-20" /> : null}
            {FOUNDER_VIDEO && scrap.big ? <PostImage post={scrap.big} sizes="(min-width: 768px) 25vw, 60vw" className="col-span-7 md:col-span-3 md:col-start-10" /> : null}
          </div>
        ) : null}
      </section>

      {/* 6.9 closing: photo 11 carries the line; the actions sit beside it. */}
      <section className="bleed mt-16 md:mt-24" aria-labelledby="closing">
        <h2 id="closing" className="sr-only">
          {LINES.weGotYou}
        </h2>
        <div className="grid md:grid-cols-2">
          {closing ? <PostImage post={closing} sizes="(min-width: 768px) 50vw, 100vw" className="w-full md:max-h-[720px]" /> : null}
          <div className="flex flex-col justify-center px-4 py-12 md:px-16 md:py-20">
            <p className="max-w-[40ch] text-[18px] leading-[1.45] md:text-[20px]">Switch your café, or get one email when the first cups land in Victoria.</p>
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

      {/* 6.9b from the street: every post that may render, pasted on the wall. */}
      <section className="mt-16 md:mt-24" aria-labelledby="street-h">
        <Reveal>
          <h2 id="street-h" className="t-section max-w-[10ch]">
            From the <span className="hl">street.</span>
          </h2>
        </Reveal>
        <div className="mt-8">
          <PosterWall posts={RENDERABLE} />
        </div>
        {site.social[0] ? (
          <p className="mt-6 text-[16px]">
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
