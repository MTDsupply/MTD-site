/**
 * Content from MTD_Website_Brief.md that is not in the catalogue: the city
 * project numbers, the founders, the lines in the brand voice. Edit here, not
 * in the layouts. Anything still owed by the founders is listed in TODO.md.
 */

/** Section 6.6: shown on the home page only once this reaches CAFES_MIN. */
export const CAFES_SWITCHED = 5;
export const CAFES_MIN = 5;
/** Café names or logos go here only with written permission from each café. */
export const CAFES: { name: string; logo?: string; href?: string }[] = [];

export const FOUNDERS = [
  { first: "Sulli", name: "Sullivan Bryan", age: 18, role: "Co-founder", photo: "/team/sullivan-bryan.jpg", alt: "Sulli Bryan, outdoors, in a dark suit" },
  { first: "Jack", name: "Jack Hill", age: 22, role: "Co-founder", photo: "/team/jack-hill.jpg", alt: "Jack Hill, in a light blue shirt, under a garden pergola" },
] as const;

/** The founder film is not shot yet; while this is null the home page shows the labelled 4:5 placeholder the brief asks for. */
export const FOUNDER_VIDEO: { mp4: string; webm?: string; poster: string } | null = null;

/** The lines Greg wrote, used as written. */
export const LINES = {
  cupProblem: "The Garden City has a cup problem.",
  noCupLeftBehind: "No cup left behind.",
  tastesNice: "Tastes nice. But what next?",
  thenWhat: "Then what?",
  whereThrow: "Where should I throw this?",
  weGotYou: "Don't worry, we got you.",
  oneLiner: "The Garden City has a cup problem, and we're two locals fixing it, starting with Victoria.",
  mission: "Every takeaway cup in Victoria, made to disappear. Then the rest of Canada.",
  heroSub: "Most cups that say compostable never actually compost, because they need an industrial facility that most of them never reach. Ours break down in a backyard compost pile, lining and all.",
  hometown: "We grew up in Victoria, and the Garden City has a cup problem like everywhere else, so this is where we start before we take it to the rest of Canada.",
  cafePromise: "We love your brand and we will never compete with it. Your logo stays on the side of the cup and ours sits on the base, so your customers know it's the real thing.",
  founders: "We're Sulli (18) and Jack (22). We grew up here. We got tired of cups that say 'compostable' but are not. So we fixed the cup.",
  madeIn: "Made in Victoria, BC. Made to Disappear Packaging Ltd.",
};

/** The Inner Harbour survey (summer 2026): 167 people, one question. Carried over from the earlier home page. */
export const SURVEY_N = 167;
export const SURVEY: [number, string][] = [
  [98, "yes, if the cup did both"],
  [90, "yes, for a cup that composts at home"],
  [87, "yes, for a cup with no microplastics"],
];

/** Cups a week, for the café inquiry form (brief, section 7). */
export const CUPS_PER_WEEK = ["Under 250", "250 to 500", "500 to 1,000", "1,000 to 2,500", "2,500 to 5,000", "More than 5,000"];

/** Victoria neighbourhoods, for the same form. */
export const NEIGHBOURHOODS = ["Downtown", "James Bay", "Fernwood", "Fairfield", "Cook Street Village", "Oak Bay", "Esquimalt", "Vic West", "Saanich", "Langford / Westshore", "Sidney", "Somewhere else"];
