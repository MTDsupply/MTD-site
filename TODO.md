# Open items from MTD_Website_Brief.md

Everything the brief marks `[TBD]` or `[VERIFY]`, and where it sits in the code. Unverified claims are wrapped in `<Claim verified={false}>` (src/components/Claim.tsx): dashed in development, hidden in production. Flip `verified` once the document is on file.

## Needs a decision or a file from the founders

1. **Headline font.** Anton (src/app/fonts/Anton-Regular.ttf, OFL) stands in for the condensed poster face. Swap the file and the `localFont` call in src/app/layout.tsx once Greg confirms the font and the licence.
2. **Logo SVG and the short "mtd." mark.** The site uses the existing wordmark PNGs (public/logo-wordmark-ink.png). Drop the SVG into public/brand/logo.svg and point src/components/Wordmark.tsx at it. The favicon (public/icon.png, apple-icon.png) is "mtd." set in Helvetica Neue until the short mark arrives.
3. **Founder video.** `FOUNDER_VIDEO` in src/data/site.ts is null, so the home page shows the "Founder video coming." paper placeholder. Set `{ mp4, webm, poster }` once it exists.
4. **A real photo of Sulli and Jack together.** The home and about pages use the two separate portraits in public/team.
5. **cup-base-studio.jpg** was not among the photos Greg sent. The "for cafés" sections use cup-sky-trees.jpg and cup-fisheye.jpg instead.
5b. **Consent for photos 08 and 09** (the Legislature crowd, including children). Both are `consentConfirmed: false` in src/data/posts.ts and do not render anywhere; flip the flag once every person has given written permission, and the home mission section, the about page and the poster wall pick them up.
5b2. **Consent for the street interview clips** (home, "We asked Victoria."): Sydney, Christina and Valentina, Cassidy and Ariel, interviewed at the Inner Harbour, in the founders' own social edits (src/data/clips.ts, public/media/interviews). They are on the site at the founders' request; the same written-permission rule as 08/09 applies, so remove an entry from `INTERVIEWS` if anyone asks.
5c. **The boiling-test caption** ("We test our own cups. Hot coffee, boiling water, the lot.") is an unverified claim until the founders confirm the wording; photo 06 shows without it in production.
6. **Straw prices and product name.** MTD-STRAW-BAMBOO in src/lib/catalog/seed.ts comes in packs of 50, 100 and 200 only (no case) at PLACEHOLDER prices ($5.50, $10, $19). Set the real prices and the "Also on Amazon" link. The name is "Slurp straws" (user, 2026-11-27); the category is just "Straws". The photo is the cup-with-a-straw shot over Victoria the founders supplied (2026-11-26).
7. **Company email.** site.email defaults to hello@madetodisappear.com (NEXT_PUBLIC_CONTACT_EMAIL overrides).
8. **TikTok.** Set NEXT_PUBLIC_TIKTOK_URL and the footer picks it up.
9. **Analytics.** Set NEXT_PUBLIC_PLAUSIBLE_DOMAIN to load Plausible (src/components/Plausible.tsx); swap in GA4 there if preferred.
10. **Café names and logos.** `CAFES` and `CAFES_SWITCHED` in src/data/site.ts. The counter shows only at 5 or more, and names go in only with written permission.
11. **Form destination** is settled: the café inquiry writes to the Supabase `quotes` table and emails the team through Resend (src/app/actions/cafe.ts).
12. **Real photos**: the twelve campaign photos are in (public/media/posts, addendum). Still mockups: cup-sky-trees, cup-fisheye and cup-sky on the cafés sections (the addendum keeps the cup-base images there). The straw photo is real now.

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
- Title, description, the hand-made 1200×630 share image (public/og.png: photo 01 whole on paper, never auto-cropped) and LocalBusiness schema (src/lib/seo.ts).
- The twelve campaign photos compressed to AVIF, WebP and JPG under 300 KB (scripts/compress-posts.mjs), `src/data/posts.ts` with consent flags, the problem two-up (02, 05), the lookout (10) in the founders section, the closing on 11, the "From the street" wall with a lightbox, the 404 on 12, photo 05 on /why-pha and 10 on /about. The hero is text (three photo heroes were rejected); 03 is hidden everywhere; 04 and 07 are on the wall only.
- Every phone clip the founders sent is on the site (src/data/clips.ts, ClipRow): the three interviews on the home page, the garden (Sulli eats the lining) and dock outtakes under the wall, the "you've been lied to" explainer and Jack's lining-burning clip on /why-pha, Jack's pamphlet walk and his "Buy our cups" bit on /cafes. Poster frame, tap to play with sound and the browser's controls, one at a time; 576×1024 MP4. The line under the dock clip describes only what is on screen because nobody has transcribed the audio; rewrite them once you have.
- The second poster set (fifteen, 2026-11-27) is compressed, in posts.ts and placed across home, cafés, why PHA, about, products and compost, with every one on the wall.
- The favicon is the supplied short mark ("mtd." from website assets/mtd-icon-transparent.PNG) on paper.
