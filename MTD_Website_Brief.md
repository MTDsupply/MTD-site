# Made to Disappear: Website Redesign Brief

> **For the AI agent (Antigravity / Claude):** This is the full spec for redesigning madetodisappear's website. Read all of it before writing code. Follow the brand system exactly. Where something is marked `[VERIFY]` or `[TBD]`, build a clearly visible placeholder and leave a `TODO` comment instead of inventing facts. Do not add sections, fonts, colours, or claims that aren't in this brief.

---

## 1. What we are

**Made to Disappear Packaging Ltd.** is a Victoria, BC company that makes home-compostable foodservice disposables: cups, lids, and straws to start. Napkins, takeout containers and more are coming later.

- Our cups use a **PHA** lining. PHA breaks down in a home compost bin.
- Most "compostable" cups use **PLA**. PLA only breaks down in an industrial composting facility, so in practice it ends up in landfill or as litter.
- Founded by **Sulli Bryan (CEO)** and **Jack Hill (President & COO)**: Sulli is 18 and Jack is 22, both from Victoria.
- We sell to **cafés (B2B)** first. Straws will also be sold direct to consumers.

**One-liner:** The Garden City has a cup problem. We're two locals fixing it, starting with Victoria.

---

## 2. The creative direction (from Greg Stogdon, ex-Burberry creative)

These are the rules. Every design decision should trace back to one of them.

1. **Youth and energy over polish.** We are two young founders (18 and 22) trying to fix our hometown. The site should feel like that: confident, a bit renegade, funny. It should not read like a corporate packaging supplier. "Sophisticated" is the failure mode.
2. **The mission comes first, the product second.** Lead with the problem and the mission ("The Garden City has a cup problem"). Products come after.
3. **Start local.** We are not changing the world. We are fixing Victoria first. Make it a city project that people and cafés can join.
4. **We're the Gore-Tex, not the brand.** For cafés, Made to Disappear is the technology inside *their* cup. Their brand is the hero and ours sits small on the bottom of the cup. Spell this out for café owners: "We love your brand. We'll never compete with it."
5. **Attack the problem, never the cafés.** Ask questions like "Then what?" and "Where should I throw this?" Never name or shame a specific café.
6. **One system, used everywhere.** What makes a brand feel cheap is inconsistency. Use two type styles, three colours, and one logo, with no exceptions.
7. **Show the founders.** Put a founder video near the top. People buy into two young people who want to change things.
8. **No gimmicks that slow people down.** No click-through splash screen and no gated entry. Visitors land straight on the hero.

---

## 3. Brand system

### Colours
| Token | Hex | Use |
|---|---|---|
| `paper` | `#F3EBDE` | Main background (warm cream, like newsprint) |
| `paper-light` | `#F9F2E4` | Alternate section background, cards |
| `ink` | `#111111` | All type, logo, borders |
| `highlight` | `#EEED4E` | Highlighter underline under key headlines, and small accents only. Keep it rare: at most one use per screen |
| `moss` | `#2F4A2B` | Optional, for dark sections around the decomposition video only |

No other colours. No gradients. No drop shadows on cards.

### Logo
- The wordmark is **"made to disappear."**, all lowercase, single line, Helvetica-style. "made to" is bold and "disappear." is light, and the period is part of the logo.
- Use the supplied SVG/PNG file exactly. **Do not rebuild it in a webfont.** `[TBD: logo file → /public/brand/logo.svg]`
- Shortened mark for the favicon and small spaces: `[TBD]`. Until it arrives, use "mtd." in the same weights.

### Type
- **Headlines:** a heavy, condensed, all-caps grotesk with a letterpress/poster feel. The moodboard type is roughly Druk Heavy / Compacta territory. `[TBD: Greg to confirm the exact font]`. Until then, use **Anton** (Google Fonts) as the placeholder.
  - Set very tight: line-height 0.85–0.9, letter-spacing -0.01em.
  - Size it big. Headlines should fill the width on mobile.
  - Optional: a subtle paper/ink-grain texture overlay on poster-style sections.
- **Body and UI:** Helvetica Neue / Inter, at regular and bold weights only.
- **Small labels:** the same body font in uppercase, letter-spacing 0.15em, small size (like "HOME COMPOSTABLE" on the cup base).
- **Handwritten accent** (like "don't worry, we got you."): use it **once** on the whole site at most, or not at all.

### The highlighter underline
A hand-drawn-looking yellow brush stroke under the last line of a key headline. Build it as an SVG path or CSS pseudo-element with slightly rough edges. Use it under the hero headline and the mission headline only.

### Voice
- Short and blunt, and asks questions.
- Funny without being snarky toward customers.
- Use "we" for us and "you" for the reader.
- Example lines in this voice (use these):
  - "THE GARDEN CITY HAS A CUP PROBLEM."
  - "NO CUP LEFT BEHIND."
  - "TASTES NICE. BUT WHAT NEXT?"
  - "THEN WHAT?"
  - "Where should I throw this?"
  - "Don't worry, we got you."

---

## 4. Assets supplied

Put these in `/public/media/`. Use `next/image` (or the equivalent) with AVIF/WebP output.

| File (rename to) | What it is | Where it goes |
|---|---|---|
| `decompose.mp4` | 10-second locked-off shot: a cup on moss breaks down to nothing, with the logo at the top. 768×960 (4:5) | Mission / "How it disappears" section. Autoplay, muted, loop, `playsinline`. Use the first frame as the poster. |
| `cup-base-studio.jpg` | Cup on its side showing the logo on the base | "For cafés" section, product page hero |
| `cup-fisheye.png` / `cup-sky.png` | Cup bottoms held toward the camera (fisheye; blue sky) | Product grid, social proof strip |
| `cup-sky-trees.png` | Cup base against sky and trees | "For cafés" |
| `poster-cup-problem.png` | "THE GARDEN CITY HAS A CUP PROBLEM." poster | Reference only. **Rebuild it as live HTML text** so it stays sharp and editable |
| `poster-no-cup.png` | "NO CUP LEFT BEHIND." poster | Reference only. Rebuild as live HTML text |
| `then-what.png` | Pile of cups against a brick wall, "THEN WHAT?" | Problem section |
| `where-throw.jpg` | Phone message "where should I throw this?" next to a cup | Problem section |
| `pocket-cup.png` | Cup in a jeans back pocket, "don't worry, we got you." | Closing / reassurance section |
| `tastes-nice.png` | Man carrying stacked cups, "TASTES NICE. BUT WHAT NEXT?" | Problem section, or skip it |
| `sweatshirt.png` | Person holding three cups wearing a "made to disappear." sweatshirt | Founders / merch / footer band |

> Note: several of these images are AI-generated mockups. Design the layout so real photos of Victoria can replace them 1:1 later, at the same aspect ratios (4:5 portrait).

---

## 5. Site map

```
/                    Home (the main page; most of the work is here)
/cafes               For cafés: co-branding, pricing request, how switching works
/products            Product catalogue (supplier-style grid)
/products/[slug]     Product detail
/why-pha             PLA vs PHA, explained simply
/about               Founders, mission, Victoria
/contact             Café inquiry + general contact
```

Navigation: logo on the left. **Cafés · Products · Why PHA · About** in the centre or on the right. One button: **"Switch your café"** → `/cafes#inquiry`. On mobile, a full-screen menu on paper background with big condensed links.

---

## 6. Home page, section by section

Order matters. Problem → mission → proof → product → café pitch → founders → action.

### 6.1 Hero
- Full-viewport section on the paper background.
- Giant condensed headline, filling the width:
  **THE GARDEN CITY HAS A CUP PROBLEM.** with the highlighter under "PROBLEM."
- Sub-line (body font): "Most 'compostable' cups never compost. Ours disappear in your backyard bin. Two locals, fixing Victoria first."
- Two buttons: **Switch your café** (solid ink) and **Watch it disappear** (outline; scrolls to 6.3).
- Small logo bottom-left, like the posters.
- **No splash screen, no carousel.**

### 6.2 The problem
A grid of three image cards: `then-what.png`, `where-throw.jpg`, `tastes-nice.png`. Each has a short caption under it:
- "Victoria goes through thousands of takeaway cups a day. `[VERIFY: real figure + source, or cut this line]`"
- "Most say 'compostable.' Most need an industrial facility Victoria's green bins don't send them to. `[VERIFY with CRD rules before publishing]`"
- "So they end up in landfill. Or on Fort Street."

Mobile: stack the cards. Desktop: 3 columns.

### 6.3 Watch it disappear
- Dark moss-coloured section with `decompose.mp4` centred at 4:5.
- Headline beside or above it: **NO CUP LEFT BEHIND.**
- Copy: "PHA is made by microbes and eaten by microbes. In a home compost, our cup goes back to soil. `[VERIFY: certified timeframe, e.g. 'within X months', from the certification]`"
- Small print: "Shown sped up. Breaks down in home compost conditions, so please don't litter. `[keep this line]`"

### 6.4 PLA vs PHA, the 15-second version
Two columns, side by side. Give them identical structure so the difference is obvious.

| | Most "compostable" cups (PLA) | Made to Disappear (PHA) |
|---|---|---|
| Needs | An industrial compost facility | Your backyard bin |
| In Victoria | `[VERIFY]` usually landfill | Home compost or green bin `[VERIFY]` |
| Leaves behind | `[VERIFY]` | Soil |

Link: "The full explanation →" to `/why-pha`.

### 6.5 For cafés: we're the Gore-Tex, you're the brand
- Image: `cup-base-studio.jpg` (logo small on the base).
- Headline: **YOUR CUP. OUR INSIDES.** (or "YOUR BRAND ON THE SIDE. OURS ON THE BOTTOM.")
- Copy: "We love your brand. We'll never compete with it. Your logo stays on the cup; ours sits quietly on the base so your customers know it's the real thing."
- Three short points:
  1. Same price ballpark as what you're paying now. `[VERIFY before publishing, or reword to "Ask us for pricing"]`
  2. Local supply out of Victoria. `[VERIFY once the supply chain is locked]`
  3. We help you tell customers: a counter sign and a social post template.
- Button: **Switch your café →**

### 6.6 The Victoria map / counter
- Headline: **[N] VICTORIA CAFÉS HAVE SWITCHED.** Pull N from a config value. Show it only when N ≥ 5.
- A row of café logos (with permission only) or a simple list of names. `[TBD: get written OK from each café]`
- Mission line: "Every takeaway cup in Victoria, made to disappear. Then the rest of Canada."

### 6.7 Products
A supplier-style grid that looks like a serious catalogue, not a cute shop. The full range shows from day one:

| Product | Status at launch |
|---|---|
| Hot cups (8, 12, 16 oz) | `reserve`: "Taking orders for [month]" |
| Lids | `reserve` |
| Bamboo straws | `available` |
| Takeout containers | `coming-soon`, greyed out |
| Napkins | `coming-soon`, greyed out |
| Cutlery | `coming-soon`, greyed out |

Each product has a `status` field in a single data file (`/data/products.ts`) set to `available | reserve | coming-soon`. **Never show "Buy now" on anything that isn't `available`.** This matters because we can't let a café down on delivery.

### 6.8 Founders
- **Founder video** embed: `[TBD: video file]`. Until it exists, show a 4:5 placeholder labelled "Founder video coming."
- Headline: **TWO LOCALS. ONE CUP PROBLEM.**
- Short copy: "We're Sulli (18) and Jack (22). We grew up here, and we got tired of 'compostable' meaning 'landfill.' So we fixed the cup."
- A real photo of the two of them `[TBD]`. If it's missing, use `sweatshirt.png`.

### 6.9 Closing
- `pocket-cup.png` full-bleed on mobile, half-width on desktop.
- Line: "Don't worry, we got you." (the one permitted handwritten moment)
- Buttons: **Switch your café** and **Get updates**, where "Get updates" is an email capture for the launch list.

### 6.10 Footer
- Large logo, nav links, contact email `[TBD: company email]`, Instagram/TikTok links.
- "Made in Victoria, BC. Made to Disappear Packaging Ltd."
- A thin highlighter rule at the top of the footer.

---

## 7. Other pages (short spec)

- **/cafes:** Expand section 6.5. Add an FAQ (Price? MOQ? Can I still put my logo on the cup? Lead time? What do I tell customers?) and the **inquiry form**: café name, contact name, email, phone, neighbourhood, cups/week (dropdown), current supplier (optional), message.
- **/products:** Grid from `/data/products.ts`, with a filter by category. Detail pages show sizes, case quantities, specs, status, and a "Request pricing" button (no cart for B2B).
- **/products/bamboo-straws:** The only DTC product. Show the 250-pack, plus an "Also on Amazon" link `[TBD]`. If straws get their own product name later, show it big, with "by made to disappear." underneath.
- **/why-pha:** A longer explainer in the same voice. Write it in plain language, at a grade-8 reading level. Include the video again plus the comparison table. Every factual claim gets a source link `[VERIFY]`.
- **/about:** Founders, the mission, and the Victoria-first plan.
- **/contact:** A simple form plus email.

---

## 8. Claims: hard rules

Canada's Competition Act requires environmental claims to be backed by proper testing. Until each claim is confirmed with a certificate or test report, **wrap it in a `<Claim verified={false}>` component** that renders it with a dashed outline in dev and **hides it in production**.

Treat these as unverified until confirmed:
- "Home compostable": needs a named certification `[VERIFY]`
- "No microplastics" / "Microplastic-free": **highest risk; hide by default**
- Any breakdown timeframe
- Any comparison claim about PLA or competitors
- Any Victoria waste or cup statistic

Never name a competitor or a specific café in a negative way.

---

## 9. Technical requirements

- **Stack:** Next.js (App Router) + TypeScript + Tailwind CSS. If a repo already exists, keep its stack.
- **Design tokens** go in `tailwind.config` (colours, fonts, spacing). No hard-coded hex values in components.
- **Content** (products, café count, copy strings) lives in `/data/*.ts` so it can be edited without touching layout.
- **Mobile first.** Most traffic will come from Instagram/TikTok on phones. Design at 390px wide first. Headlines must fill the width without overflowing.
- **Video:** compress `decompose.mp4` to under 2 MB (H.264 plus a WebM version), lazy-load it below the fold, and show the poster image until it plays. Respect `prefers-reduced-motion` by showing the poster only.
- **Performance:** Lighthouse mobile score ≥ 90 for performance, accessibility, and SEO. Fonts self-hosted with `font-display: swap`.
- **Accessibility:** alt text on every image (written, not "image of"), visible focus states, AA contrast. Ink on paper passes. Ink on highlight passes. Never put white text on the highlight colour.
- **Forms:** café inquiry and email capture post to an API route. `[TBD: destination — email via Resend, Supabase table, or n8n webhook]`. Show success and error states in the brand voice.
- **SEO:** title "Made to Disappear | Home-compostable cups for Victoria cafés", a meta description, Open Graph image (use the "CUP PROBLEM" poster style), and LocalBusiness schema for Victoria, BC.
- **Analytics:** a placeholder for Plausible or GA4 `[TBD]`.

---

## 10. Don'ts

- ❌ Splash screen or click-to-enter
- ❌ Generic e-commerce look (rounded cards, pastel gradients, stock "eco" leaves, green everywhere)
- ❌ More than the two type styles above (plus the one handwritten moment)
- ❌ Corporate phrases like "sustainable solutions", "eco-friendly packaging partner", "leveraging"
- ❌ Shaming named cafés or competitors
- ❌ "Buy now" on products we can't ship yet
- ❌ Rebuilding the logo in a font
- ❌ Unverified environmental claims visible in production

---

## 11. Done when

- [ ] Home page matches section 6, in that order, on mobile and desktop
- [ ] Brand tokens are in the Tailwind config, and no stray colours or fonts are used
- [ ] Headlines are live text (not images) with the highlighter underline on the hero and mission headlines
- [ ] The video autoplays muted with a poster image and respects reduced motion
- [ ] Product statuses are driven by `/data/products.ts`, and nothing un-shippable can be bought
- [ ] All `[VERIFY]` claims are hidden in production
- [ ] Inquiry form works end to end
- [ ] Lighthouse mobile scores are ≥ 90
- [ ] Every `[TBD]` is listed in a `TODO.md` at the repo root

---

## 12. Open items for the founders

1. Exact headline font from Greg (and the licence)
2. Logo SVG and the short "mtd." mark
3. Founder video and a real photo of Sulli and Jack
4. Certification documents for "home compostable", and test data for any microplastics claim
5. Real Victoria photos to replace the AI mockups
6. Straw product name (if they get their own brand)
7. Form destination and analytics choice
8. Written OK from cafés before their logos or names go on the site
