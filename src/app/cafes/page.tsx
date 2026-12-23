import { Suspense } from "react";
import Image from "next/image";
import { getCatalog } from "@/lib/catalog/queries";
import { site } from "@/lib/site";
import { pageMeta, faqLd, breadcrumbLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { CafeInquiryForm } from "@/components/CafeInquiryForm";
import { ClipRow } from "@/components/ClipRow";
import { PAMPHLETS, PLEASE } from "@/data/clips";
import { PostImage } from "@/components/PostImage";
import { post } from "@/data/posts";
import { QUOTE_KINDS, type QuoteKind } from "@/lib/quote-kinds";
import { money, unitMoney, count } from "@/lib/format";
import { hasVolumeTier, BULK_MIN_UNITS, PRINT_MIN_UNITS } from "@/lib/pricing";
import { LINES } from "@/data/site";
import { v } from "@/lib/asset-version";

export const metadata = pageMeta({
  title: "For cafés · your brand on the side, ours on the bottom",
  description: `Switch your Victoria café to a hot cup that composts at home, with your logo on the side and ours on the base. We price by the case, send cafés a free sample pack, print custom runs from ${count(PRINT_MIN_UNITS)} cups, and reply to every ask within a day.`,
  path: "/cafes",
});

export default async function CafesPage({ searchParams }: PageProps<"/cafes">) {
  const catalog = await getCatalog();
  const volume = hasVolumeTier(catalog.products);
  const catBySlug = new Map(catalog.categories.map((c) => [c.slug, c]));
  const live = catalog.products
    .filter((p) => p.status === "live" && catBySlug.get(p.categorySlug)?.status === "live" && p.categorySlug !== "straws")
    .sort((a, b) => (catBySlug.get(a.categorySlug)?.sortOrder ?? 9) - (catBySlug.get(b.categorySlug)?.sortOrder ?? 9) || a.sortOrder - b.sortOrder);
  const cups = live.filter((p) => p.categorySlug === "cups");
  const lid = live.find((p) => p.categorySlug === "lids") ?? null;
  const cheapest = cups.length ? Math.min(...cups.map((p) => p.unitPrice)) : null;
  const gardenCity = post("g12");
  const pair = [post("g02"), post("g13")].filter((p): p is NonNullable<typeof p> => !!p);

  const faq: [string, string][] = [
    ["Price?", `${cheapest != null ? `From ${unitMoney(cheapest)} a cup by the case of 1,000` : "By the case of 1,000"}${lid ? `, and ${unitMoney(lid.unitPrice)} a lid` : ""}.${volume ? ` Order ${count(BULK_MIN_UNITS)} cups at once and every case of cups drops a cent.` : ""} The table above has every number.`],
    ["Minimum order?", "One case of 1,000, with no contract and no commitment to the next one. If you want to run them on your machines first, ask for a sample pack and we send it free."],
    ["Can I still put my logo on the cup?", `Yes, and please do. Your brand goes on the side and ours sits small on the base. Printed runs start at ${count(PRINT_MIN_UNITS)} cups and we send a proof before anything is made, and under that the cups come plain white and you keep using your sleeves and stamps.`],
    ["Lead time?", `${catalog.categories.find((c) => c.slug === "cups")?.restockWhen ? `We are taking orders now for ${catalog.categories.find((c) => c.slug === "cups")?.restockWhen} delivery, and we tell you the date before you pay.` : "Cases ship from stock, and we tell you the date before you pay."}`],
    ["What do I tell customers?", "That the cup goes in their home compost, lid and all, and that it is made from material certified home-compostable by TÜV Austria. A counter sign and a social post template come with your first case, so you do not have to write it yourself."],
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 pb-8">
      <PageHeader
        eyebrow="For cafés"
        title={
          <>
            Your brand on the side. Ours on the <span className="hl">bottom.</span>
          </>
        }
        description={LINES.cafePromise}
        actions={
          <a href="#inquiry" className="btn btn-primary btn-lg">
            Switch your café
          </a>
        }
      />

      <section className="mt-12 grid gap-8 md:grid-cols-2 md:items-center md:gap-14">
        <Reveal>
          {gardenCity ? (
            <PostImage post={gardenCity} sizes="(min-width: 768px) 50vw, 100vw" priority />
          ) : (
            <div className="relative aspect-[4/5] overflow-hidden bg-paper-light">
              <Image src={v("/media/cup-fisheye.jpg")} alt="Someone holding a cup out toward the camera, base first, with the made to disappear mark on the bottom" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
          )}
        </Reveal>
        <Reveal>
          <h2 className="t-page max-w-[14ch]">We&rsquo;re the <span className="whitespace-nowrap">Gore-Tex</span> and you&rsquo;re the brand.</h2>
          <p className="mt-5 max-w-[44ch] text-[17px] leading-[1.5]">Nobody orders a coffee because of the cup company, they order it because of you, so the outside of the cup is yours, with your logo, your colours, your sleeve and your stamp. The inside is ours, and that is the part that decides where the cup ends up.</p>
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
              <span>We help you tell your customers, with a counter sign and a social post template.</span>
            </li>
          </ol>
        </Reveal>
      </section>

      <section className="mt-16 md:mt-24">
        <Reveal>
          <h2 className="t-section">How switching works.</h2>
        </Reveal>
        <div className="mt-8 grid border-t-2 border-ink md:grid-cols-3">
          {[
            ["Try them.", "Ask for a sample pack with each cup size and the lid, which is free for cafés, and run them on your machines for a week."],
            ["Order a case.", "Cups come in cases of 1,000 with no contract, and approved accounts get net-30 terms and reorder from their account page."],
            ["Tell people.", "Put the counter sign up, post once, and let your customers take the cup home to the compost."],
          ].map(([h, t], i) => (
            <div key={h} className="border-b border-line py-6 md:border-b-0 md:border-r md:pr-6 md:last:border-r-0 md:[&:not(:first-child)]:pl-6">
              <p className="t-label tnum">0{i + 1}</p>
              <h3 className="t-heading mt-2">{h}</h3>
              <p className="mt-3 text-[16px] leading-[1.5]">{t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* The pamphlet clip: clip left, a few plain lines right (redone 2026-11-27 after the user disliked the first block). */}
      <section className="mt-16 grid gap-8 md:mt-24 md:grid-cols-[320px_1fr] md:items-center md:gap-14">
        <div className="mx-auto w-full max-w-[320px] md:mx-0">
          <ClipRow items={[PAMPHLETS]} cols={1} label="Dropping off pamphlets downtown" />
        </div>
        <Reveal>
          <h2 className="t-section max-w-[12ch]">You might have one of our pamphlets.</h2>
          <p className="mt-5 max-w-[40ch] text-[17px] leading-[1.5]">We printed a stack and walked them around downtown. If you got one, this is us.</p>
          <p className="mt-6">
            <a href="#inquiry" className="font-bold underline underline-offset-4">
              Switch your café &rarr;
            </a>
          </p>
        </Reveal>
      </section>

      {pair.length ? (
        <section className="mt-16 grid grid-cols-2 gap-4 md:mt-24 md:gap-8" aria-label="Two posters">
          {pair.map((p) => (
            <PostImage key={p.id} post={p} sizes="(min-width: 768px) 50vw, 50vw" />
          ))}
        </section>
      ) : null}

      <section className="mt-16 md:mt-24">
        <Reveal>
          <h2 className="t-section">What it costs.</h2>
          <p className="mt-4 max-w-[52ch] text-[17px] leading-[1.5]">
            Prices are by the case of 1,000, in Canadian dollars before tax{volume ? `, and if you order ${count(BULK_MIN_UNITS)} cups at once every case of cups drops a cent` : ""}.
          </p>
        </Reveal>
        <div className="mt-8 overflow-x-auto">
          <table className="price-table w-full text-[15px] max-sm:[&_td]:!px-2 max-sm:[&_th]:!px-2 sm:text-[16px]">
            <thead>
              <tr>
                <th>Product</th>
                <th className="num">Per case<span className="max-sm:hidden"> of 1,000</span></th>
                <th className="num">Per cup</th>
                {volume ? <th className="num">{count(BULK_MIN_UNITS)}+<span className="max-sm:hidden"> cups</span></th> : null}
              </tr>
            </thead>
            <tbody>
              {live.map((p) => (
                <tr key={p.sku}>
                  <td className="wrap font-bold max-sm:!min-w-0">{p.name}</td>
                  <td className="num">{money(p.casePrice)}</td>
                  <td className="num">{unitMoney(p.unitPrice)}</td>
                  {volume ? <td className="num">{p.bulkUnitPrice != null ? unitMoney(p.bulkUnitPrice) : <span className="text-stone">one price</span>}</td> : null}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px]">
          <a href="#inquiry" className="font-bold underline underline-offset-4">
            Ask for a quote →
          </a>
          <a href="/price-list.pdf" className="underline underline-offset-4">
            Price list (PDF)
          </a>
        </div>
      </section>

      <section className="mt-16 md:mt-24">
        <Reveal>
          <h2 className="t-section">Questions cafés ask.</h2>
        </Reveal>
        <div className="mt-6 divide-y divide-line border-y-2 border-ink">
          {faq.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[19px] font-bold">
                <h3 className="text-[19px] font-bold">{q}</h3>
                <span aria-hidden="true" className="text-[24px] leading-none transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-[66ch] text-[16px] leading-[1.55]">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="inquiry" className="mt-16 scroll-mt-24 md:mt-24">
        <Reveal>
          <h2 className="t-section max-w-[12ch]">
            Switch your <span className="hl">café.</span>
          </h2>
          <p className="mt-4 max-w-[48ch] text-[17px] leading-[1.5]">Tell us about the café and we reply within a day with a price and a date, with no contract and no sales call.</p>
        </Reveal>
        <div className="mt-6 grid gap-10 md:grid-cols-[1fr_300px] md:items-start md:gap-14">
          <div>
            <Suspense fallback={<CafeInquiryForm />}>
              <InquiryWithPreset searchParams={searchParams} />
            </Suspense>
            <p className="mt-4 text-[14px] text-stone">
              Rather email?{" "}
              <a href={`mailto:${site.email}`} className="font-bold text-ink underline underline-offset-4">
                {site.email}
              </a>
            </p>
          </div>
          <div className="mx-auto w-full max-w-[300px] md:pt-2">
            <ClipRow items={[PLEASE]} cols={1} label="Jack, the whole pitch" />
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          faqLd(faq),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Cafés", path: "/cafes" },
          ]),
        ]}
      />
    </div>
  );
}

async function InquiryWithPreset({ searchParams }: { searchParams: PageProps<"/cafes">["searchParams"] }) {
  const sp = await searchParams;
  const kind = typeof sp.kind === "string" && QUOTE_KINDS.some(([k]) => k === sp.kind) ? (sp.kind as QuoteKind) : "bulk";
  const sku = typeof sp.sku === "string" ? sp.sku.toUpperCase() : undefined;
  return <CafeInquiryForm presetKind={kind} presetSku={sku} />;
}
