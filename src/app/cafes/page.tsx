import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { getCatalog } from "@/lib/catalog/queries";
import { site } from "@/lib/site";
import { pageMeta, faqLd, breadcrumbLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { Claim, SHOW_UNVERIFIED } from "@/components/Claim";
import { CafeInquiryForm } from "@/components/CafeInquiryForm";
import { CostCalculator } from "@/components/CostCalculator";
import { QUOTE_KINDS, type QuoteKind } from "@/lib/quote-kinds";
import { money, unitMoney, count } from "@/lib/format";
import { bulkCasePrice, hasVolumeTier, BULK_MIN_UNITS, PRINT_MIN_UNITS } from "@/lib/pricing";
import { LINES } from "@/data/site";
import { v } from "@/lib/asset-version";

export const metadata = pageMeta({
  title: "For cafés · your brand on the side, ours on the bottom",
  description: `Switch your Victoria café to a hot cup that composts at home. Your logo stays on the cup, ours sits on the base. Case pricing, free sample packs, custom printing from ${count(PRINT_MIN_UNITS)} cups. Ask and we reply within a day.`,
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

  const faq: [string, string][] = [
    ["Price?", `${cheapest != null ? `From ${unitMoney(cheapest)} a cup by the case of 1,000` : "By the case of 1,000"}${lid ? `, and ${unitMoney(lid.unitPrice)} a lid` : ""}.${volume ? ` Order ${count(BULK_MIN_UNITS)} cups at once and every case of cups drops a cent.` : ""} The table below has every number. Prices in CAD before tax.`],
    ["Minimum order?", "One case of 1,000. No contract, no commitment to the next one. If you want to run them on your machines first, ask for a sample pack and we send it free."],
    ["Can I still put my logo on the cup?", `Yes, and please do. Your brand on the side, ours small on the base. Printed runs start at ${count(PRINT_MIN_UNITS)} cups and we send a proof before anything is made. Under that, the cups come plain white and you keep using your sleeves and stamps.`],
    ["Lead time?", `${catalog.categories.find((c) => c.slug === "cups")?.restockWhen ? `We are taking orders now for ${catalog.categories.find((c) => c.slug === "cups")?.restockWhen} delivery.` : "Cases ship from stock."} We tell you the date before you pay.`],
    ["What do I tell customers?", "That the cup goes in their home compost, lid and all, and that it is made from material certified home-compostable by TÜV Austria. A counter sign and a social post template come with your first case, so you do not have to write it yourself."],
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 pb-8">
      <PageHeader
        eyebrow="For cafés"
        title={
          <>
            Your cup. Our <span className="hl">insides.</span>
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
          <div className="relative aspect-[4/5] overflow-hidden bg-paper-light">
            <Image src={v("/media/cup-fisheye.jpg")} alt="Someone holding a cup out toward the camera, base first, with the made to disappear mark on the bottom" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        </Reveal>
        <Reveal>
          <h2 className="t-page max-w-[12ch]">We&rsquo;re the Gore-Tex. You&rsquo;re the brand.</h2>
          <p className="mt-5 max-w-[44ch] text-[17px] leading-[1.5]">Nobody orders a coffee because of the cup company. They order it because of you. So the outside of the cup is yours: your logo, your colours, your sleeve, your stamp. The inside is ours, and that is the part that decides where the cup ends up.</p>
          <ol className="mt-6 max-w-[44ch] space-y-3 border-t border-line pt-5 text-[16px] leading-[1.45]">
            <li className="flex gap-4">
              <span className="t-label pt-1 tnum">01</span>
              <span>Ask us for pricing. We quote by the case and reply within a day.</span>
            </li>
            {SHOW_UNVERIFIED ? (
              <Claim verified={false} as="li" className="flex gap-4">
                <span className="t-label pt-1 tnum">02</span>
                <span>Local supply out of Victoria.</span>
              </Claim>
            ) : null}
            <li className="flex gap-4">
              <span className="t-label pt-1 tnum">{SHOW_UNVERIFIED ? "03" : "02"}</span>
              <span>We help you tell customers: a counter sign and a social post template.</span>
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
            ["Try them.", "Ask for a sample pack: each cup size and the lid, free for cafés. Run them on your machines for a week."],
            ["Order a case.", "Cases of 1,000, by the case, no contract. Approved accounts get net-30 and reorder from their account page."],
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

      <section className="mt-16 md:mt-24">
        <Reveal>
          <h2 className="t-section">What it costs.</h2>
          <p className="mt-4 max-w-[52ch] text-[17px] leading-[1.5]">One price by the case{volume ? `, and a cent less on every case of cups once an order reaches ${count(BULK_MIN_UNITS)} cups` : ""}. Put in roughly how many cups you go through a month and see the month.</p>
        </Reveal>
        <div className="mt-8">
          <CostCalculator cups={cups} lid={lid} />
        </div>
        <div className="mt-10 overflow-x-auto">
          <table className="price-table w-full text-sm">
            <thead>
              <tr>
                <th>SKU</th>
                <th>Product</th>
                <th className="num">Case</th>
                <th className="num">Per case</th>
                <th className="num">Per unit</th>
                {volume ? <th className="num">Per unit, {count(BULK_MIN_UNITS)}+ cups</th> : null}
              </tr>
            </thead>
            <tbody>
              {live.map((p) => (
                <tr key={p.sku}>
                  <td className="sku">{p.sku}</td>
                  <td>{p.name}</td>
                  <td className="num">{count(p.caseCount)}</td>
                  <td className="num">{money(p.casePrice)}</td>
                  <td className="num">{unitMoney(p.unitPrice)}</td>
                  {volume ? <td className="num">{p.bulkUnitPrice != null ? <>{unitMoney(p.bulkUnitPrice)} <span className="text-stone">({money(bulkCasePrice(p) ?? 0)} a case)</span></> : unitMoney(p.unitPrice)}</td> : null}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-[13px] text-stone">
          Prices in CAD before tax. Download the{" "}
          <a href="/price-list.pdf" className="underline underline-offset-4">
            one-page price list (PDF)
          </a>
          .
        </p>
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
          <p className="mt-4 max-w-[48ch] text-[17px] leading-[1.5]">Tell us about the café and we reply within a day. No contract, no sales call, just a price and a date.</p>
        </Reveal>
        <div className="mt-6">
          <Suspense fallback={<CafeInquiryForm />}>
            <InquiryWithPreset searchParams={searchParams} />
          </Suspense>
        </div>
        <p className="mt-4 text-[14px] text-stone">
          Rather email?{" "}
          <a href={`mailto:${site.email}`} className="font-bold text-ink underline underline-offset-4">
            {site.email}
          </a>
        </p>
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
