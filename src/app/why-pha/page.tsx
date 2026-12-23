import Link from "next/link";
import { site } from "@/lib/site";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { PlaVsPha } from "@/components/PlaVsPha";
import { DecomposeVideo } from "@/components/DecomposeVideo";
import { pageMeta, breadcrumbLd, faqLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { ARTICLES, SOURCES } from "@/lib/learn";
import { PostImage } from "@/components/PostImage";
import { post } from "@/data/posts";
import { ClipRow } from "@/components/ClipRow";
import { LIED_TO, LINING } from "@/data/clips";

export const metadata = pageMeta({
  title: "Why PHA · PLA vs PHA, explained simply",
  description: `Every paper cup has a lining, and most are plastic or PLA, which needs an industrial facility. Ours is PHA, made by microbes and eaten by microbes, and certified home-compostable by ${site.certifier}. Here is the whole difference in plain words, with sources.`,
  path: "/why-pha",
});

/*
 * The long explainer (brief, section 7): plain language at a grade-8 level,
 * the same comparison table as the home page, the clip again, and a source
 * for every fact. Facts that still want a document render only in development.
 */

const FAQ: [string, string][] = [
  ["Is PHA a plastic?", "It does the job of one in the cup, holding hot coffee and sealing the seam, but it is made by microbes and microbes break it down. Under the European definition it counts as a plastic because it is made in a factory by fermentation, and we would rather tell you that than dodge it."],
  ["Will it hold up to hot coffee?", "Yes, these are hot cups built for coffee and tea, and they work like any other paper cup until you are done with them."],
  ["What is the difference between home and industrial compostable?", "Industrial compost runs hot, around 58 °C, in a managed facility. Home compost is a pile in a backyard at whatever temperature the weather gives it. A material certified home-compostable has been tested to break down in the second one. Most 'compostable' cups are only certified for the first."],
  ["Do I need a special bin?", "No, a normal backyard compost works. Tear the cup up so there is more edge for the microbes to get at and bury it with the food scraps."],
  ["Can I see the certificate?", "Email us and we send it over. The certifications page lists what each certificate covers."],
];

export default function WhyPhaPage() {
  const sources = [...(ARTICLES.find((a) => a.slug === "pha-vs-pla")?.sources ?? []), "crd"];
  const lining = post("05");
  const conditions = post("g08");
  const flatWhite = post("g07");
  const yourEx = post("g04");
  return (
    <div className="mx-auto max-w-7xl px-4 pb-8">
      <PageHeader eyebrow="Why PHA" title={<>Why most &ldquo;compostable&rdquo; cups aren&rsquo;t.</>} description="Every paper cup has a thin lining on the inside so it holds liquid. That lining decides what the cup really is, and where it ends up. Here is the whole thing in plain words." />

      <div className="mt-12 grid gap-12 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <div className="max-w-[62ch] space-y-12 text-[17px] leading-[1.6]">
          <Reveal as="section">
            <h2 className="t-page">Every cup has a lining.</h2>
            <p className="mt-4">Paper on its own soaks up coffee, so every hot cup gets a thin coat on the inside. You cannot see it, but it is there and it is the part that matters.</p>
            <p className="mt-3">Most cups use ordinary plastic for that coat, and that cup will never compost anywhere. Some cups use PLA, some use a water-based coating, and ours use PHA.</p>
            {/* 64:45 columns make the 4:5 poster and the 9:16 clip the same height with neither cropped (user, 2026-11-27). */}
            <div className="mt-6 grid grid-cols-[64fr_45fr] items-start gap-4 md:max-w-xl">
              {lining ? <PostImage post={lining} sizes="(min-width: 768px) 20vw, 50vw" /> : null}
              <ClipRow items={[LINING]} cols={1} label="The lining, pulled out and lit" />
            </div>
          </Reveal>

          <Reveal as="section">
            <h2 className="t-page">What PLA is.</h2>
            <p className="mt-4">PLA is made from plant sugar, usually corn or sugar cane, which is fermented and then turned into a plastic. It is the lining in most cups that say compostable on the side.</p>
            <p className="mt-3">PLA only breaks down when it is kept at around 58 °C for weeks, which happens inside an industrial compost facility and not in a backyard pile or on the side of the road. Many facilities will not take cups at all, so a PLA cup usually goes to the dump.</p>
            {conditions ? <PostImage post={conditions} sizes="(min-width: 768px) 40vw, 100vw" className="mt-6 max-w-md" /> : null}
          </Reveal>

          <Reveal as="section">
            <h2 className="t-page">What PHA is.</h2>
            <p className="mt-4">PHA is made by microbes, which store energy as PHA the way we store fat, and that PHA is collected and used as the lining in our cups.</p>
            <p className="mt-3">The same kinds of microbes that make it can eat it, so when the cup lands in a compost pile the lining is food rather than litter. It holds your coffee the way plastic does and then it goes back to soil.</p>
            <p className="mt-3">Our cups are made from material certified home-compostable by {site.certifier}, which means it was tested in the conditions of a backyard pile rather than a factory. The certification requires the material to break down within twelve months in those conditions.</p>
            <div className="band-moss mt-6 max-w-[420px] p-4">
              <DecomposeVideo mp4="/media/decompose.mp4" webm="/media/decompose.webm" poster="/media/decompose-poster.jpg" />
              <p className="mt-3 text-[14px] leading-[1.5] text-paper/85">This is sped up. The cup breaks down in home compost conditions, so please don&rsquo;t litter.</p>
            </div>
          </Reveal>

          <Reveal as="section">
            <h2 className="t-page">Side by side.</h2>
            <div className="mt-6">
              <PlaVsPha compact />
            </div>
            {flatWhite ? <PostImage post={flatWhite} sizes="(min-width: 768px) 40vw, 100vw" className="mt-6 max-w-md" /> : null}
          </Reveal>

          <Reveal as="section">
            <h2 className="t-page">What happens in Victoria.</h2>
            <p className="mt-4">Take the cup home, tear it up and put it in the compost with the grounds, and the lid can go in too because it is the same material. The food scraps program in the Capital Region does not accept to-go cups or anything sold as compostable plastic, so the home compost is where ours belongs.</p>
            <p className="mt-3">
              <Link href="/compost" className="font-bold underline underline-offset-4">
                How to compost it, step by step →
              </Link>
            </p>
            {yourEx ? <PostImage post={yourEx} sizes="(min-width: 768px) 40vw, 100vw" className="mt-6 max-w-md" /> : null}
          </Reveal>

          <Reveal as="section">
            <h2 className="t-page">Two questions to ask any cup supplier.</h2>
            <ol className="mt-5 space-y-4">
              {[
                ["What is the lining made of?", "If the answer is a brand name and not a material, ask again."],
                ["What does the certificate cover?", "Ask whether it covers home or industrial composting, and whether it covers the finished cup or just the material."],
              ].map(([h, t], i) => (
                <li key={h} className="flex gap-4">
                  <span className="t-label shrink-0 pt-1 tnum">0{i + 1}</span>
                  <div>
                    <p className="font-bold">{h}</p>
                    <p className="mt-1 text-[15px] leading-[1.5] text-stone">{t}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-5">We answer both for you every time: ours is PHA, and the certificate covers the material for home composting.</p>
          </Reveal>

          <Reveal as="section">
            <h2 className="t-page">Questions.</h2>
            <div className="mt-5 divide-y divide-line border-y-2 border-ink">
              {FAQ.map(([q, a]) => (
                <details key={q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-bold">
                    <h3 className="text-[17px] font-bold">{q}</h3>
                    <span aria-hidden="true" className="text-[22px] leading-none transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-[16px] leading-[1.55]">{a}</p>
                </details>
              ))}
            </div>
          </Reveal>

          <Reveal as="section">
            <h2 className="t-heading">Sources.</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-[14px] leading-[1.5] text-stone">
              {sources.map((id) => {
                const s = SOURCES[id];
                return s ? (
                  <li key={id}>
                    {s.href ? (
                      <a href={s.href} className="underline underline-offset-4" rel="noopener" target="_blank">
                        {s.cite}
                      </a>
                    ) : (
                      s.cite
                    )}
                  </li>
                ) : null;
              })}
            </ol>
            <p className="mt-4 text-[15px]">
              Longer reads, each with its sources:{" "}
              <Link href="/learn/pha-vs-pla" className="font-bold underline underline-offset-4">
                PHA vs PLA
              </Link>
              ,{" "}
              <Link href="/learn/pha-vs-water-based-coatings" className="font-bold underline underline-offset-4">
                PHA vs water-based coatings
              </Link>
              ,{" "}
              <Link href="/learn/home-compostable-vs-industrial-compostable" className="font-bold underline underline-offset-4">
                home vs industrial compostable
              </Link>
              .
            </p>
          </Reveal>
          <Reveal as="section" className="poster p-5">
            <p className="t-label">For cafés</p>
            <p className="mt-2 text-[16px] leading-[1.5]">Your logo goes on the side and ours on the bottom. Ask for a sample pack and run them on your machines.</p>
            <p className="mt-4">
              <Link href="/cafes#inquiry" className="btn btn-primary btn-sm">
                Switch your café
              </Link>
            </p>
          </Reveal>
        </div>

        {/* Sulli's explainer follows the reader down the right-hand side while they read (user, 2026-11-27): the aside is
            the full height of the row and holds only the clip, which sticks under the header. Sized from the viewport
            height so the whole 9:16 frame is on screen at once. Phones show it first, at a modest width. */}
        <aside className="order-first md:order-none">
          <div className="max-w-[260px] md:sticky md:top-24 md:max-w-[calc((100vh-10rem)*9/16)]">
            <ClipRow items={[LIED_TO]} cols={1} label="Sulli on the word compostable" />
          </div>
        </aside>
      </div>

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Why PHA", path: "/why-pha" },
          ]),
          faqLd(FAQ),
        ]}
      />
    </div>
  );
}
