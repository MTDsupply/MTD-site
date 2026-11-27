import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { FOUNDERS, LINES } from "@/data/site";
import { PostImage } from "@/components/PostImage";
import { post } from "@/data/posts";

export const metadata = pageMeta({
  title: `About · two locals, one cup problem`,
  description: `${site.name} is Sulli Bryan (18) and Jack Hill (22), two people from Victoria, BC who got tired of 'compostable' cups that never compost. PHA-lined cups, certified home-compostable by TÜV Austria. Victoria first, then the rest of Canada.`,
  path: "/about",
});

export default function AboutPage() {
  const hero = post("07");
  const garage = post("03");
  const lookout = post("10");
  const street = [post("08"), post("09")].filter((p): p is NonNullable<typeof p> => !!p);
  return (
    <div className="mx-auto max-w-7xl px-4 pb-8">
      <PageHeader eyebrow="About" title={<>Two locals. One cup <span className="hl">problem.</span></>} description={LINES.founders} />

      {/* The three of us: Sulli, Jack, and Sulli at the table with the compost. One row, one size. */}
      <section className="mt-10 grid grid-cols-2 gap-4 md:mt-12 md:grid-cols-3 md:gap-6" aria-label="The founders">
        {FOUNDERS.map((f) => (
          <Reveal key={f.name}>
            <div className="relative aspect-[3/4] overflow-hidden bg-paper-light">
              <Image src={f.photo} alt={f.alt} fill quality={90} sizes="(min-width: 768px) 33vw, 50vw" className="object-cover" style={{ filter: "grayscale(1) contrast(1.05)" }} />
            </div>
            <h2 className="t-heading mt-4">
              {f.first}, {f.age}.
            </h2>
            <p className="mt-1 text-[15px] text-stone">
              {f.name} &middot; {f.role}
            </p>
          </Reveal>
        ))}
        {hero ? (
          <Reveal className="col-span-2 md:col-span-1">
            <PostImage post={hero} sizes="(min-width: 768px) 33vw, 100vw" priority className="mx-auto max-w-[420px] md:max-w-none" />
            <p className="mt-4 text-[15px] leading-[1.5] text-stone md:mt-[calc(1rem+2.2em)]">The kitchen table. Where the first cup went into the compost.</p>
          </Reveal>
        ) : null}
      </section>

      <div className="mt-16 space-y-16 text-[17px] leading-[1.6] md:mt-24 md:space-y-24">
        {/* the mission, with the garage beside it */}
        <Reveal as="section" className="grid gap-8 md:grid-cols-[minmax(0,62ch)_1fr] md:items-start md:gap-16">
          <div>
            <h2 className="t-page">The mission.</h2>
            <p className="mt-4">{LINES.oneLiner}</p>
            <p className="mt-3">We are not changing the world. We are fixing one city&rsquo;s cups, and we are starting with the one we grew up in. If a café in Victoria serves coffee in a takeaway cup, we want that cup to go home with the customer and into the compost. Lid and all.</p>
            <p className="mt-3">We are not a brand on the side of the cup. Your café is. We are the part inside, the lining that decides where the cup ends up. We love your brand and we will never compete with it.</p>
            <h2 className="t-page mt-12">Why the name.</h2>
            <p className="mt-4">A cup you use for twenty minutes should be gone a few months later, not sitting around for two hundred years. Everything we sell is made from material certified to break down in a home compost pile, which is the only kind of composting most people actually have. Made to disappear. That is the whole promise, and the certifications page is the whole claim.</p>
          </div>
          {garage ? (
            <div className="md:pt-2">
              <PostImage post={garage} sizes="(min-width: 1120px) 380px, (min-width: 768px) 36vw, 100vw" className="mx-auto max-w-[380px] md:ml-auto md:mr-0 md:rotate-[1.5deg]" />
              <p className="mx-auto mt-3 max-w-[380px] text-[15px] leading-[1.5] text-stone md:ml-auto md:mr-0">The garage. Also the warehouse, the office and the loading dock.</p>
            </div>
          ) : null}
        </Reveal>

        {/* Victoria first, with the lookout beside it */}
        <Reveal as="section" className="grid gap-8 md:grid-cols-[minmax(0,62ch)_1fr] md:items-start md:gap-16">
          <div>
            <h2 className="t-page">Victoria first.</h2>
            <ol className="mt-5 space-y-4">
              {site.locations.map((l, i) => (
                <li key={l.city} className="flex gap-4">
                  <span className="t-label shrink-0 pt-1 tnum">0{i + 1}</span>
                  <div>
                    <p className="font-bold">
                      {l.city}
                      {l.status === "live" ? "" : `, ${l.when}`}
                    </p>
                    <p className="mt-1 text-[15px] leading-[1.5] text-stone">{l.status === "live" ? "Now. Café by café, starting downtown." : "After Victoria works."}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-5">{LINES.mission}</p>
            {street.length === 2 ? (
              <div className="mt-10">
                <div className="grid grid-cols-2 gap-4">
                  {street.map((p) => (
                    <PostImage key={p.id} post={p} sizes="(min-width: 768px) 30vw, 50vw" />
                  ))}
                </div>
                <p className="mt-4">We stood outside the Legislature with a cooler of freezies and asked people about their cups.</p>
              </div>
            ) : null}
          </div>
          {lookout ? (
            <div className="md:pt-2">
              <PostImage post={lookout} sizes="(min-width: 1120px) 380px, (min-width: 768px) 36vw, 100vw" className="mx-auto max-w-[380px] md:ml-auto md:mr-0" />
            </div>
          ) : null}
        </Reveal>

        <section className="poster max-w-[62ch] p-5 text-[15px]">
          <p>
            {site.legalName} &middot; {site.city}, {site.province}, {site.country} &middot;{" "}
            <a href={`mailto:${site.email}`} className="font-bold underline underline-offset-4">
              {site.email}
            </a>
          </p>
          <p className="mt-2">
            <Link href="/cafes#inquiry" className="font-bold underline underline-offset-4">
              Switch your café &rarr;
            </Link>
          </p>
        </section>
      </div>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
    </div>
  );
}
