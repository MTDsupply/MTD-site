# Open items from MTD_Website_Brief.md

Everything the brief marks `[TBD]` or `[VERIFY]`, and where it sits in the code. Unverified claims are wrapped in `<Claim verified={false}>` (src/components/Claim.tsx): dashed in development, hidden in production. Flip `verified` once the document is on file.

## Needs a decision or a file from the founders

1. **Headline font.** Anton (src/app/fonts/Anton-Regular.ttf, OFL) stands in for the condensed poster face. Swap the file and the `localFont` call in src/app/layout.tsx once Greg confirms the font and the licence.
2. **Logo SVG and the short "mtd." mark.** The site uses the existing wordmark PNGs (public/logo-wordmark-ink.png). Drop the SVG into public/brand/logo.svg and point src/components/Wordmark.tsx at it. The favicon (public/icon.png, apple-icon.png) is "mtd." set in Helvetica Neue until the short mark arrives.
3. **Founder video.** `FOUNDER_VIDEO` in src/data/site.ts is null, so the home page shows the "Founder video coming." placeholder over the sweatshirt photo. Set `{ mp4, webm, poster }` once it exists.
4. **A real photo of Sulli and Jack together.** The home and about pages use the two separate portraits in public/team.
5. **cup-base-studio.jpg** was not among the photos Greg sent. The "for cafés" sections use cup-sky-trees.jpg and cup-fisheye.jpg instead.
6. **Straw price and product name.** MTD-STRAW-BAMBOO in src/lib/catalog/seed.ts carries a placeholder price ($24 a pack of 250) and the white straw photo from docs/source-photos/straws. Set the real price, the name if straws get their own brand, and the "Also on Amazon" link.
7. **Company email.** site.email defaults to hello@madetodisappear.com (NEXT_PUBLIC_CONTACT_EMAIL overrides).
8. **TikTok.** Set NEXT_PUBLIC_TIKTOK_URL and the footer picks it up.
9. **Analytics.** Set NEXT_PUBLIC_PLAUSIBLE_DOMAIN to load Plausible (src/components/Plausible.tsx); swap in GA4 there if preferred.
10. **Café names and logos.** `CAFES` and `CAFES_SWITCHED` in src/data/site.ts. The counter shows only at 5 or more, and names go in only with written permission.
11. **Form destination** is settled: the café inquiry writes to the Supabase `quotes` table and emails the team through Resend (src/app/actions/cafe.ts).
12. **Real Victoria photos** to replace the mockups in public/media at the same 4:5 ratio (then-what, where-throw, tastes-nice, pocket-cup, sweatshirt, cup-sky-trees, cup-fisheye, cup-sky).

## Claims waiting on a source (hidden in production)

- "Thousands a day" of takeaway cups in Victoria (home, problem section).
- "Most need an industrial facility that Victoria's curbside compost doesn't send them to" (home, problem section; check CRD rules).
- The breakdown timeframe, "within a year" (home, watch it disappear; why-pha).
- PLA vs PHA rows "In Victoria" and "Leaves behind" (src/components/PlaVsPha.tsx). The "Needs" row is shown: it is the certified home-compostable vs industrial distinction, sourced in src/lib/learn.ts.
- "Local supply out of Victoria" (home and cafés, point 02).
- "Many facilities will not take cups at all, so a PLA cup usually goes to the dump" and the Capital Region curbside line (why-pha).
- **"No microplastics"** is printed on the cup base in the photographs. It is not stated in the site copy on the brief pages; the certifications and learn pages still carry it from before and want the test data behind it.

## Done

- Brand tokens (paper, paper-light, ink, highlight, moss) in the `@theme` block of src/app/globals.css; no other colours in the new sections.
- Headlines are live text with the highlighter (`.hl`) under the hero and mission lines.
- decompose.mp4 / .webm / poster in public/media, built from the four breakdown frames; autoplay muted, lazy, poster under reduced motion.
- Product status (`available | reserve | coming-soon`) derived in src/lib/availability.ts; nothing not available shows "add to cart".
- Café inquiry form end to end (src/components/CafeInquiryForm.tsx → src/app/actions/cafe.ts).
- Title, description, Open Graph image (src/app/opengraph-image.tsx) and LocalBusiness schema (src/lib/seo.ts).
