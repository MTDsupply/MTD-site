/**
 * The twelve campaign photos (MTD_Website_Photos_Addendum.md). Shot by the
 * founders in Victoria, graded, with Greg's poster line and the logo already in
 * the image, so they are never cropped (object-fit: contain in a box of the
 * same ratio) and never get text or a logo laid over them. Compressed copies
 * live in public/media/posts (scripts/compress-posts.mjs); next/image serves
 * AVIF and WebP from the JPG. Originals are in docs/brand/posts.
 */
export type Post = {
  id: string;
  src: string;
  ratio: "4/5" | "3/4";
  /** The exact text in the image. */
  headline: string;
  /** Alt text from the addendum, used exactly. */
  alt: string;
  hasMembersOfPublic: boolean;
  /** Must be true to render when hasMembersOfPublic. The founders flip it once they have permission. */
  consentConfirmed: boolean;
  /** Pulled from every surface by the founders (03 "Global HQ.", 2026-11-26). */
  hidden?: boolean;
};

export const POSTS: Post[] = [
  { id: "01", src: "/media/posts/01_garden-city-cup-problem.jpg", ratio: "4/5", headline: "THE GARDEN CITY HAS A CUP PROBLEM.", alt: 'Hand holding a paper espresso cup next to pink roses on a Victoria sidewalk. Text: "The Garden City has a cup problem."', hasMembersOfPublic: false, consentConfirmed: true },
  { id: "02", src: "/media/posts/02_tastes-nice-what-next.jpg", ratio: "4/5", headline: "TASTES NICE. BUT WHAT NEXT?", alt: 'Hand holding a paper espresso cup in front of purple garden flowers. Text: "Tastes nice. But what next?"', hasMembersOfPublic: false, consentConfirmed: true },
  { id: "03", src: "/media/posts/03_global-hq.jpg", ratio: "4/5", headline: "GLOBAL HQ.", alt: 'A home garage packed with boxes of paper cups. Text: "Global HQ."', hasMembersOfPublic: false, consentConfirmed: true, hidden: true },
  { id: "04", src: "/media/posts/04_whered-the-bottom-go.jpg", ratio: "4/5", headline: "WHERE'D THE BOTTOM GO?", alt: 'Looking into a paper cup whose bottom has torn away, against a brick wall. Text: "Where\'d the bottom go?"', hasMembersOfPublic: false, consentConfirmed: true },
  { id: "05", src: "/media/posts/05_whats-lining-your-cup.jpg", ratio: "4/5", headline: "WHAT'S LINING YOUR CUP?", alt: 'Thin plastic film peeled from inside a paper cup, on a dark countertop. Text: "What\'s lining your cup?"', hasMembersOfPublic: false, consentConfirmed: true },
  { id: "06", src: "/media/posts/06_yes-we-boiled-it.jpg", ratio: "4/5", headline: "YES, WE BOILED IT.", alt: 'A paper cup held with tongs in a pot of boiling water. Text: "Yes, we boiled it."', hasMembersOfPublic: false, consentConfirmed: true },
  { id: "07", src: "/media/posts/07_then-what.jpg", ratio: "3/4", headline: "THEN WHAT?", alt: 'Co-founder Sulli at a table beside a paper cup and small piles of soil. Text: "Then what?"', hasMembersOfPublic: false, consentConfirmed: true },
  { id: "08", src: "/media/posts/08_we-asked-victoria.jpg", ratio: "3/4", headline: "WE ASKED VICTORIA ABOUT CUPS.", alt: 'Two young founders with a cooler and a "4 questions = free freezie" sign outside the BC Legislature. Text: "We asked Victoria about cups."', hasMembersOfPublic: true, consentConfirmed: false },
  { id: "09", src: "/media/posts/09_victoria-has-opinions.jpg", ratio: "3/4", headline: "VICTORIA HAS OPINIONS.", alt: 'A small crowd gathered around the founders and their freezie cooler beside a stone wall. Text: "Victoria has opinions."', hasMembersOfPublic: true, consentConfirmed: false },
  { id: "10", src: "/media/posts/10_no-cup-left-behind.jpg", ratio: "4/5", headline: "NO CUP LEFT BEHIND.", alt: 'A young man on a rocky lookout above Victoria holding a paper cup. Text: "No cup left behind."', hasMembersOfPublic: false, consentConfirmed: true },
  { id: "11", src: "/media/posts/11_dont-worry-we-got-you.jpg", ratio: "4/5", headline: "DON'T WORRY, WE GOT YOU.", alt: 'Hand holding a paper espresso cup over green grass. Text: "Don\'t worry, we got you."', hasMembersOfPublic: false, consentConfirmed: true },
  { id: "12", src: "/media/posts/12_see-you-never.jpg", ratio: "4/5", headline: "SEE YOU NEVER. (in your compost. not on the lawn.)", alt: 'An empty paper cup standing in grass at golden hour. Text: "See you never. In your compost, not on the lawn."', hasMembersOfPublic: false, consentConfirmed: true },
  // The second set of fifteen (2026-11-27, "more website assets" at the repo root; originals in docs/brand/posts/set2, compressed by scripts/compress-posts-set2.mjs).
  { id: "g01", src: "/media/posts/g01_ghosting-but-ethical.jpg", ratio: "4/5", headline: "GHOSTING, BUT MAKE IT ETHICAL.", alt: 'A paper cup lying in a compost pile among leaves and soil. Text: "Ghosting, but make it ethical."', hasMembersOfPublic: false, consentConfirmed: true },
  { id: "g02", src: "/media/posts/g02_commitment-issues.jpg", ratio: "4/5", headline: "COMMITMENT ISSUES? SAME.", alt: 'A paper cup on a marble windowsill in the sun. Text: "Commitment issues? Same."', hasMembersOfPublic: false, consentConfirmed: true },
  { id: "g03", src: "/media/posts/g03_here-today-gone-later.jpg", ratio: "4/5", headline: "HERE TODAY. GONE LATER.", alt: 'Two frames side by side: a paper cup standing in soil, then just the soil. Text: "Here today. Gone later."', hasMembersOfPublic: false, consentConfirmed: true },
  { id: "g04", src: "/media/posts/g04_your-ex.jpg", ratio: "4/5", headline: "YOUR EX SHOULD BE THIS EASY TO GET RID OF.", alt: 'A hand dropping a paper cup into an open green compost bin. Text: "Your ex should be this easy to get rid of."', hasMembersOfPublic: false, consentConfirmed: true },
  { id: "g05", src: "/media/posts/g05_main-character.jpg", ratio: "4/5", headline: "MAIN CHARACTER. SHORT LIFESPAN.", alt: 'A hand holding a lidded cup up to a blue sky, base first, with the small mark on the bottom. Text: "Main character. Short lifespan."', hasMembersOfPublic: false, consentConfirmed: true },
  { id: "g06", src: "/media/posts/g06_breakups-breakdowns.jpg", ratio: "4/5", headline: "BREAKUPS ARE HARD. BREAKDOWNS AREN'T.", alt: 'Black type on paper. Text: "Breakups are hard. Breakdowns aren\'t."', hasMembersOfPublic: false, consentConfirmed: true },
  { id: "g07", src: "/media/posts/g07_flat-white-lie.jpg", ratio: "4/5", headline: "THE FLAT WHITE LIE.", alt: 'A flat white with latte art in a paper cup on a dark counter. Text: "The flat white lie."', hasMembersOfPublic: false, consentConfirmed: true },
  { id: "g08", src: "/media/posts/g08_compostable-conditions-apply.jpg", ratio: "4/5", headline: "COMPOSTABLE* (*CONDITIONS APPLY.)", alt: 'Black type on paper with a tiny footnote. Text: "Compostable*. Conditions apply."', hasMembersOfPublic: false, consentConfirmed: true },
  { id: "g09", src: "/media/posts/g09_im-compostable-every-cup.jpg", ratio: "4/5", headline: "\"I'M COMPOSTABLE.\" — EVERY CUP, EVER.", alt: 'A row of nine identical white paper cups under black type. Text: "I\'m compostable. Every cup, ever."', hasMembersOfPublic: false, consentConfirmed: true },
  { id: "g10", src: "/media/posts/g10_latte-is-cute.jpg", ratio: "4/5", headline: "YOUR LATTE IS CUTE. YOUR CUP IS A PROBLEM.", alt: 'A hand holding a latte with a heart in the foam, seen from above. Text: "Your latte is cute. Your cup is a problem."', hasMembersOfPublic: false, consentConfirmed: true },
  { id: "g11", src: "/media/posts/g11_oat-milk-wont-save-you.jpg", ratio: "4/5", headline: "OAT MILK WON'T SAVE YOU.", alt: 'Black type on paper. Text: "Oat milk won\'t save you."', hasMembersOfPublic: false, consentConfirmed: true },
  { id: "g12", src: "/media/posts/g12_garden-city-garden-cups.jpg", ratio: "4/5", headline: "GARDEN CITY. GARDEN CUPS.", alt: 'A hand holding a paper cup in front of the Legislature, the harbour and hanging flower baskets. Text: "Garden City. Garden cups."', hasMembersOfPublic: false, consentConfirmed: true },
  { id: "g13", src: "/media/posts/g13_better-ending.jpg", ratio: "4/5", headline: "GOOD COFFEE DESERVES A BETTER ENDING.", alt: 'A paper cup on a wooden windowsill at dusk with rain on the street outside. Text: "Good coffee deserves a better ending."', hasMembersOfPublic: false, consentConfirmed: true },
  { id: "g14", src: "/media/posts/g14_small-cup-big-energy.jpg", ratio: "4/5", headline: "SMALL CUP. BIG ENERGY.", alt: 'Two friends laughing and raising espresso cups at a table outside at night. Text: "Small cup. Big energy."', hasMembersOfPublic: false, consentConfirmed: true },
  { id: "g15", src: "/media/posts/g15_finish-your-coffee.jpg", ratio: "4/5", headline: "FINISH YOUR COFFEE. WE'LL HANDLE THE REST.", alt: 'A hand tossing a paper cup toward a compost bin on a city sidewalk. Text: "Finish your coffee. We\'ll handle the rest."', hasMembersOfPublic: false, consentConfirmed: true },
];

/** Hard rule: a post with members of the public renders only once consent is confirmed. */
export function canRender(p: Post): boolean {
  return !p.hidden && (!p.hasMembersOfPublic || p.consentConfirmed);
}

/** A post by id, or null when it may not render. */
export function post(id: string): Post | null {
  const p = POSTS.find((x) => x.id === id);
  return p && canRender(p) ? p : null;
}

export const RENDERABLE = POSTS.filter(canRender);

/**
 * Greg's posters (docs/brand/greg): "Tastes nice. But what next?" (the man carrying four trays of cups, tastes-nice-IMG_7965.jpeg)
 * and "Then what?" (the pile of dumped cups against a brick wall, then-what-IMG_1426.jpeg). Not among the twelve, so not in
 * POSTS and never on the wall; the home problem row uses them in place of 02 and 05 at the user's request (2026-11-26).
 */
export const TASTES_NICE_POSTER: Post = { id: "tastes-nice", src: "/media/posts/tastes-nice-poster.jpg", ratio: "4/5", headline: "TASTES NICE. BUT WHAT NEXT?", alt: 'A smiling man outside a café carrying four trays of takeaway coffee cups stacked to his chin. Text: "Tastes nice. But what next?"', hasMembersOfPublic: false, consentConfirmed: true };

export const THEN_WHAT_POSTER: Post = { id: "then-what", src: "/media/posts/then-what-poster.jpg", ratio: "4/5", headline: "THEN WHAT?", alt: 'A pile of used paper coffee cups, lids and a torn cardboard box dumped against a brick wall. Text: "Then what?"', hasMembersOfPublic: false, consentConfirmed: true };
