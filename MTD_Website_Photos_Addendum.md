# Made to Disappear: Website Photos Addendum

> **For the AI agent (Antigravity / Claude):** This adds to `MTD_Website_Brief.md`. Follow that brief for everything else. This file tells you where the 12 real campaign photos go and how to handle them. **Where this file and the brief disagree about images, this file wins.**

---

## 1. Why these photos matter (Greg's direction)

Greg Stogdon (ex-Burberry creative) warned that AI-generated imagery makes a brand feel corporate. These 12 photos were shot by the founders in Victoria, then colour-graded, with Greg's poster typography added. They show the youth, energy and "we're fixing our hometown" attitude he wants on the site.

**Rules:**
1. **Real photos replace the AI mockups.** Wherever the brief points to `then-what.png`, `where-throw.jpg`, `tastes-nice.png`, `pocket-cup.png` or `sweatshirt.png`, use the real photo mapped below. Only keep an AI mockup if no real photo fits that slot, and leave a `TODO: replace with real photo` comment on it.
2. **The headline and the "made to disappear." logo are already in each image.** Don't put more text or a logo on top of them, and don't put another logo right next to them.
3. **Never crop off the headline or the logo.** Show every image at its native aspect ratio with `object-fit: contain` inside a box of the matching ratio. If an image must fill a wider space, put the paper colour (`#F3EBDE`) beside it. Never use `object-fit: cover` on these.
4. **Every image needs a live-text equivalent.** The baked-in headline isn't readable by screen readers or search engines. Put the headline in the alt text (see the table). Where an image is the main visual of a section, also put the headline in a visually hidden `<h2>`.

---

## 2. Files

Put the originals in `/public/media/posts/`. They are large PNGs (about 6 MB each), so **convert every one to AVIF plus WebP**, with JPG as a fallback. Keep each under 300 KB at 1080 px wide, and serve them with `next/image` and responsive `sizes`.

| # | File | Ratio | Headline in image |
|---|---|---|---|
| 01 | `01_garden-city-cup-problem.png` | 4:5 | THE GARDEN CITY HAS A CUP PROBLEM. |
| 02 | `02_tastes-nice-what-next.png` | 4:5 | TASTES NICE. BUT WHAT NEXT? |
| 03 | `03_global-hq.png` | 4:5 | GLOBAL HQ. |
| 04 | `04_whered-the-bottom-go.png` | 4:5 | WHERE'D THE BOTTOM GO? |
| 05 | `05_whats-lining-your-cup.png` | 4:5 | WHAT'S LINING YOUR CUP? |
| 06 | `06_yes-we-boiled-it.png` | 4:5 | YES, WE BOILED IT. |
| 07 | `07_then-what.png` | 3:4 | THEN WHAT? |
| 08 | `08_we-asked-victoria.png` | 3:4 | WE ASKED VICTORIA ABOUT CUPS. |
| 09 | `09_victoria-has-opinions.png` | 3:4 | VICTORIA HAS OPINIONS. |
| 10 | `10_no-cup-left-behind.png` | 4:5 | NO CUP LEFT BEHIND. |
| 11 | `11_dont-worry-we-got-you.png` | 4:5 | DON'T WORRY, WE GOT YOU. |
| 12 | `12_see-you-never.png` | 4:5 | SEE YOU NEVER. (in your compost. not on the lawn.) |

Create `/data/posts.ts` with one entry per image:

```ts
export type Post = {
  id: string;            // "01"
  src: string;           // "/media/posts/01_garden-city-cup-problem.png"
  ratio: "4/5" | "3/4";
  headline: string;      // exact text in the image
  alt: string;           // from section 5
  hasMembersOfPublic: boolean;
  consentConfirmed: boolean; // must be true to render if hasMembersOfPublic
};
```

**Hard rule:** entries 08 and 09 show members of the public, including children. Set `hasMembersOfPublic: true` and `consentConfirmed: false` for both. The site **must not render** any post where `hasMembersOfPublic && !consentConfirmed`. Show nothing in that spot rather than an empty box. The founders will flip the flag once they have permission.

---

## 3. Where each photo goes (home page)

This follows the section numbers in `MTD_Website_Brief.md` §6.

### 6.1 Hero: photo 01
- **Mobile:** photo 01 fills the width at 4:5. The two buttons (**Switch your café**, **Watch it disappear**) go directly under it on the paper background.
- **Desktop:** two columns. Photo 01 is on the left at about 45% width. On the right go the sub-line ("Most 'compostable' cups never compost. Ours disappear in your backyard bin. Two locals, fixing Victoria first.") and the two buttons, vertically centred.
- The `<h1>` is "The Garden City has a cup problem." Make it visually hidden, because the image already shows it.
- Don't put the big live-text headline here too; it would duplicate the image.

### 6.2 The problem: photos 02, 04, 05
- A three-card grid that replaces the AI images. Order: **05** (What's lining your cup?), **04** (Where'd the bottom go?), **02** (Tastes nice. But what next?).
- Mobile: a horizontal swipe carousel with snap points, peeking the next card at 85% width. Desktop: three columns.
- A short caption goes under each card in body font. Keep the `[VERIFY]` wording from the brief, and use no claims that haven't been confirmed.

### 6.3 Watch it disappear: video plus photo 06
- Keep `decompose.mp4` as the main piece.
- Next to it on desktop, or under it on mobile, show photo **06** (Yes, we boiled it.) with the caption: "We test our own cups. Hot coffee, boiling water, the lot." `[VERIFY: only keep if they actually did heat/boil testing — they did per photo, confirm wording]`

### 6.5 For cafés
- Keep the cup-base image from the brief for the Gore-Tex point. No campaign photo goes here, because this section should feel calm and premium for café owners.

### 6.6 Victoria counter / mission: photos 08, 09 (only with consent)
- If consent is confirmed, a two-image row of **08** and **09** with the line: "We stood outside the Legislature with a cooler of freezies and asked people about their cups."
- If consent is not confirmed, the section shows only the café counter and mission line, as in the brief.

### 6.8 Founders: photos 07, 10, 03
- An editorial layout (not a grid) where the images sit at different sizes and slightly offset, like a scrapbook:
  - **07** (Then what?: Sulli at the table) is the largest.
  - **10** (No cup left behind: the lookout) is medium.
  - **03** (Global HQ: the garage of boxes) is small, with a slight 2–3° rotation.
- Copy: "We're Sulli (18) and Jack (22). We grew up here. Our HQ is a garage. We got tired of 'compostable' meaning 'landfill,' so we fixed the cup."
- The founder video placeholder from the brief stays above this.

### 6.9 Closing: photo 11
- Photo **11** (Don't worry, we got you.) replaces `pocket-cup.png`. It's full-bleed on mobile and half-width on desktop, with the buttons on the other half.
- The brief allowed one handwritten moment here. Drop it, because the photo already carries this line.

### New section 6.9b: "From the street" poster wall (place it just before the footer)
- Heading in the condensed type: **FROM THE STREET.**, with a highlighter under "STREET."
- A masonry grid of **all posts that may be rendered**, in order 01→12. Use 2 columns on mobile and 4 on desktop, with a 4 px gap and no rounded corners.
- Clicking an image opens a simple lightbox with arrow-key navigation and Esc to close.
- Under the grid: **Follow along on Instagram →** `[TBD: Instagram URL]`
- Add a slight random rotation (between −1.5° and 1.5°) per tile on desktop only, so it feels like posters pasted on a wall. Respect `prefers-reduced-motion` by turning off any hover animations.

---

## 4. Other pages

| Page | Photos | Notes |
|---|---|---|
| `/why-pha` | 05 at the top, then 04, then 06 | Interleave them between the explainer paragraphs, one image per idea. |
| `/about` | 07 as the hero, then 03 and 10 | Add 08 and 09 only if consent is confirmed. |
| `/cafes` | None from this set | Keep it calm and product-focused. Use the cup-base images. |
| `/products/bamboo-straws` | None yet | `TODO: real straw photos when stock arrives` |
| Open Graph / social share image | 01, cropped to 1200×630 | **Make this crop as a separate file** with the headline fully visible, placed on the paper background. Don't auto-crop it. |
| 404 page | 12 (See you never.) | Copy: "This page made itself disappear." with a button: **Back home**. |

---

## 5. Alt text (use exactly)

| # | Alt text |
|---|---|
| 01 | Hand holding a paper espresso cup next to pink roses on a Victoria sidewalk. Text: "The Garden City has a cup problem." |
| 02 | Hand holding a paper espresso cup in front of purple garden flowers. Text: "Tastes nice. But what next?" |
| 03 | A home garage packed with boxes of paper cups. Text: "Global HQ." |
| 04 | Looking into a paper cup whose bottom has torn away, against a brick wall. Text: "Where'd the bottom go?" |
| 05 | Thin plastic film peeled from inside a paper cup, on a dark countertop. Text: "What's lining your cup?" |
| 06 | A paper cup held with tongs in a pot of boiling water. Text: "Yes, we boiled it." |
| 07 | Co-founder Sulli at a table beside a paper cup and small piles of soil. Text: "Then what?" |
| 08 | Two young founders with a cooler and a "4 questions = free freezie" sign outside the BC Legislature. Text: "We asked Victoria about cups." |
| 09 | A small crowd gathered around the founders and their freezie cooler beside a stone wall. Text: "Victoria has opinions." |
| 10 | A young man on a rocky lookout above Victoria holding a paper cup. Text: "No cup left behind." |
| 11 | Hand holding a paper espresso cup over green grass. Text: "Don't worry, we got you." |
| 12 | An empty paper cup standing in grass at golden hour. Text: "See you never. In your compost, not on the lawn." |

---

## 6. Don'ts (on top of the brief's list)

- ❌ Cropping off the headline or logo on any photo
- ❌ Adding text, gradients, filters or overlays on top of these images
- ❌ Rendering 08 or 09 without `consentConfirmed: true`
- ❌ Using these photos on `/cafes` (keep that page calm and premium)
- ❌ Shipping the original 6 MB PNGs (compress first)
- ❌ Keeping an AI mockup where a real photo fits

---

## 7. Done when

- [ ] All 12 images are compressed to AVIF/WebP and under 300 KB each
- [ ] `/data/posts.ts` exists with consent flags, and 08/09 are hidden by default
- [ ] Hero uses 01 with a visually hidden h1 and no duplicated headline
- [ ] Problem section uses 05, 04, 02 in a swipe carousel on mobile
- [ ] Founders section uses 07, 10, 03 in the offset scrapbook layout
- [ ] Closing uses 11, and the "From the street" wall shows every image allowed to render
- [ ] 404 page uses 12
- [ ] No image is cropped, and every image has its alt text from §5
- [ ] The OG share image is a separate, hand-made 1200×630 file
- [ ] Lighthouse mobile scores are still ≥ 90
