/**
 * The founders' phone clips, all portrait, encoded to 576×1024 MP4 in
 * public/media/interviews (originals in docs/brand/interviews, local only:
 * *.MOV is gitignored). Every clip the founders sent is on the site somewhere
 * (user, 2026-11-26). The line under each says only what the clip shows or
 * what its own captions say, never a paraphrase of the audio.
 */
export type Clip = {
  id: string;
  /** Bold lead: a name or a short title. */
  title: string;
  /** The rest of the line under the clip. */
  line: string;
  mp4: string;
  poster: string;
  seconds: number;
};

/** The Inner Harbour interviews: a cooler of freezies, a sign, four questions. */
export const INTERVIEWS: Clip[] = [
  { id: "sydney", title: "Sydney", line: "“Compostable for sure.”", mp4: "/media/interviews/sydney.mp4", poster: "/media/interviews/sydney.jpg", seconds: 22 },
  { id: "christina", title: "Christina and Valentina", line: "“Compostable? Yes.”", mp4: "/media/interviews/christina.mp4", poster: "/media/interviews/christina.jpg", seconds: 20 },
  { id: "cassidy", title: "Cassidy and Ariel", line: "“Absolutely, yeah.”", mp4: "/media/interviews/cassidy.mp4", poster: "/media/interviews/cassidy.jpg", seconds: 20 },
];

/** Sulli, to camera, on the word "compostable" (captions burnt in). */
export const LIED_TO: Clip = { id: "lied-to", title: "Listen up, coffee", line: "Sulli on what “compostable” on a cup actually means. Captions on.", mp4: "/media/interviews/lied-to.mp4", poster: "/media/interviews/lied-to.jpg", seconds: 47 };

/** Jack, with pliers and a lighter, setting the lining from a paper cup on fire. */
export const LINING: Clip = { id: "lining", title: "Jack", line: "Pulls the lining out of a paper cup and lights it.", mp4: "/media/interviews/lining.mp4", poster: "/media/interviews/lining.jpg", seconds: 26 };

/** Jack walking fifteen pamphlets around downtown Victoria's cafés (captions burnt in; the old end card trimmed). */
export const PAMPHLETS: Clip = { id: "pamphlets", title: "Jack", line: "Fifteen pamphlets, one afternoon downtown. If your café was closed, this is the pamphlet.", mp4: "/media/interviews/pamphlets.mp4", poster: "/media/interviews/pamphlets.jpg", seconds: 34 };

/** Jack on the beach: "Buy our cups." Eleven seconds, the whole pitch. */
export const PLEASE: Clip = { id: "please", title: "Jack", line: "The whole pitch, in eight seconds.", mp4: "/media/interviews/please.mp4", poster: "/media/interviews/please.jpg", seconds: 8 };

/** The ones we could not leave out: Sulli eating the lining, Jack on the dock, Jack by the hedge. */
export const OUTTAKES: Clip[] = [
  { id: "garden", title: "Sulli", line: "Eats the lining.", mp4: "/media/interviews/garden.mp4", poster: "/media/interviews/garden.jpg", seconds: 17 },
  { id: "dock", title: "Jack", line: "A plastic cup, a dock, and the harbour.", mp4: "/media/interviews/dock.mp4", poster: "/media/interviews/dock.jpg", seconds: 15 },
  { id: "hedge", title: "Jack", line: "By the hedge.", mp4: "/media/interviews/hedge.mp4", poster: "/media/interviews/hedge.jpg", seconds: 8 },
];
