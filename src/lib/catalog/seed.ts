import type { Catalog, Category, Cert, Product } from "./types";

/**
 * Seed catalogue. Range per MTD_Website_Brief.md (section 6.7): hot cups and lids (taking orders),
 * bamboo straws (available, the one direct-to-consumer product), and takeout containers, napkins and
 * cutlery (coming soon, greyed out). This is the source of truth for `scripts/seed.ts`, which
 * upserts it into Supabase, and the fallback the site renders if the database
 * is unreachable. A category's `status` drives every surface: home grid,
 * /products grid, mega-menu, footer and /certifications.
 */

export const categories: Category[] = [
  {
    slug: "cups",
    name: "Hot cups",
    shortName: "Cups",
    description: "8, 12 and 16 oz hot cups. PHA-lined paper, 100% certified home-compostable material.",
    status: "live",
    lineDrawing: "/drawings/category-cups.svg",
    sortOrder: 1,
    restockWhen: "February 2027",
  },
  {
    slug: "lids",
    name: "Lids",
    description: "Hot cup lids to fit the 8, 12 and 16 oz cups. PHA, 100% certified home-compostable material.",
    status: "live",
    lineDrawing: "/drawings/category-lids.svg",
    sortOrder: 2,
    restockWhen: "February 2027",
  },
  {
    slug: "straws",
    name: "Straws",
    shortName: "Straws",
    description: "Slurp straws: bamboo drinking straws in packs of 50, 100 and 200. The one product we sell direct to anyone.",
    status: "live",
    lineDrawing: "/drawings/MTD-STR-200.svg",
    sortOrder: 3,
    restockWhen: null,
  },
  {
    slug: "containers",
    name: "Takeout containers",
    shortName: "Containers",
    description: "Takeout containers from the same home-compostable material. Coming later.",
    status: "coming_soon",
    lineDrawing: "/drawings/category-containers.svg",
    sortOrder: 4,
    restockWhen: null,
  },
  {
    slug: "napkins",
    name: "Napkins",
    description: "Napkins. Coming later.",
    status: "coming_soon",
    lineDrawing: "/drawings/category-napkins.svg",
    sortOrder: 5,
    restockWhen: null,
  },
  {
    slug: "cutlery",
    name: "Cutlery",
    description: "Cutlery. Coming later.",
    status: "coming_soon",
    lineDrawing: "/drawings/category-cutlery.svg",
    sortOrder: 6,
    restockWhen: null,
  },
];

const CUP_CERT = "tuv-home-cups";

/*
 * Pricing (set by the user on 2026-11-14), cases of 1,000:
 *   cups 17¢ / 18¢ / 19¢ → $170 / $180 / $190 per case under 10,000 units
 *   cups 16¢ / 17¢ / 18¢ → $160 / $170 / $180 per case at 10,000 cups or more
 *     (bulkUnitPrice; src/lib/pricing.ts BULK_MIN_UNITS counts cups only,
 *     packs included, never lids, and reprices every cup case line once reached)
 *   lids 9¢ (one lid fits all three sizes) → $90 per case, no volume tier
 * Consumer packs follow Cup Casa's bundle sizes (100 / 200 / 500) and its
 * markup: the 100-pack is about 2× the café unit price, the 500-pack about
 * 18% less per unit than the 100-pack. `packPrice`/`packCount` mirror the
 * smallest tier.
 */

export const products: Product[] = [
  {
    sku: "MTD-CUP-8H",
    categorySlug: "cups",
    name: "8 oz hot cup",
    size: "8 oz",
    material: "PHA-lined paper",
    unitPrice: 0.17,
    casePrice: 170,
    caseCount: 1000,
    bulkUnitPrice: 0.16,
    packs: [{ count: 100, price: 36 }, { count: 200, price: 66 }, { count: 500, price: 150 }],
    packPrice: 36,
    packCount: 100,
    certId: CUP_CERT,
    images: [],
    status: "live",
    specs: {
      lining: "PHA",
      capacity: "8 oz / 237 ml",
      rimDiameter: "80 mm",
      caseDimensions: "41 × 41 × 46 cm",
      caseWeight: "9.5 kg",
    },
    goesWith: ["MTD-LID-HOT"],
    sortOrder: 1,
  },
  {
    sku: "MTD-CUP-12H",
    categorySlug: "cups",
    name: "12 oz hot cup",
    size: "12 oz",
    material: "PHA-lined paper",
    unitPrice: 0.18,
    casePrice: 180,
    caseCount: 1000,
    bulkUnitPrice: 0.17,
    packs: [{ count: 100, price: 40 }, { count: 200, price: 72 }, { count: 500, price: 165 }],
    packPrice: 40,
    packCount: 100,
    certId: CUP_CERT,
    images: [],
    status: "live",
    specs: {
      lining: "PHA",
      capacity: "12 oz / 355 ml",
      rimDiameter: "90 mm",
      caseDimensions: "46 × 46 × 48 cm",
      caseWeight: "12 kg",
    },
    goesWith: ["MTD-LID-HOT"],
    sortOrder: 2,
  },
  {
    sku: "MTD-CUP-16H",
    categorySlug: "cups",
    name: "16 oz hot cup",
    size: "16 oz",
    material: "PHA-lined paper",
    unitPrice: 0.19,
    casePrice: 190,
    caseCount: 1000,
    bulkUnitPrice: 0.18,
    packs: [{ count: 100, price: 44 }, { count: 200, price: 80 }, { count: 500, price: 180 }],
    packPrice: 44,
    packCount: 100,
    certId: CUP_CERT,
    images: [],
    status: "live",
    specs: {
      lining: "PHA",
      capacity: "16 oz / 473 ml",
      rimDiameter: "90 mm",
      caseDimensions: "46 × 46 × 56 cm",
      caseWeight: "14 kg",
    },
    goesWith: ["MTD-LID-HOT"],
    sortOrder: 3,
  },
  {
    sku: "MTD-LID-HOT",
    categorySlug: "lids",
    name: "Hot cup lid",
    size: "Fits 8, 12 and 16 oz",
    material: "PHA",
    unitPrice: 0.09,
    casePrice: 90,
    caseCount: 1000,
    bulkUnitPrice: null,
    packs: [{ count: 100, price: 18 }, { count: 200, price: 33 }, { count: 500, price: 75 }],
    packPrice: 18,
    packCount: 100,
    certId: CUP_CERT,
    images: [],
    status: "live",
    specs: { rimDiameter: "90 mm (80 mm adapter ring for 8 oz)" },
    goesWith: ["MTD-CUP-8H", "MTD-CUP-12H", "MTD-CUP-16H"],
    sortOrder: 1,
  },
  {
    // The only direct-to-consumer product (brief, section 7). PRICE IS A PLACEHOLDER until the founders set it (TODO.md).
    sku: "MTD-STRAW-BAMBOO",
    categorySlug: "straws",
    name: "Slurp straws",
    size: "Packs of 50, 100 and 200",
    material: "Bamboo",
    // PLACEHOLDER prices (TODO.md item 6). No case: straws are packs only, so caseCount is 0 and every case surface skips them.
    unitPrice: 0.095,
    casePrice: 0,
    caseCount: 0,
    bulkUnitPrice: null,
    packs: [
      { count: 50, price: 5.5 },
      { count: 100, price: 10 },
      { count: 200, price: 19 },
    ],
    packPrice: 5.5,
    packCount: 50,
    certId: null,
    images: [],
    status: "live",
    specs: { length: "200 mm" },
    goesWith: [],
    sortOrder: 1,
  },
];

export const certs: Cert[] = [
  {
    id: CUP_CERT,
    name: "100% certified home-compostable material",
    certifier: "TÜV Austria",
    // TODO: enter the certificate number and drop the PDF into /public/certs.
    number: null,
    pdfUrl: null,
    coveredSkus: ["MTD-CUP-8H", "MTD-CUP-12H", "MTD-CUP-16H", "MTD-LID-HOT"],
  },
];

export const seedCatalog: Catalog = { categories, products, certs };
