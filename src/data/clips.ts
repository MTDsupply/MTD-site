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
export const LIED_TO: Clip = { id: "lied-to", title: "Listen up, coffee", line: "Sulli on what “compostable” on a cup actually means. Captions on.", mp4: "/media/interviews/lied-to.mp4", poster: "/media/interviews/lied-to.jpg", seconds: 49 };

/** Sulli peeling the lining out of a paper cup. */
export const LINING: Clip = { id: "lining", title: "The lining", line: "Sulli peels it out of a paper cup with a pair of pliers.", mp4: "/media/interviews/lining.mp4", poster: "/media/interviews/lining.jpg", seconds: 26 };

/** Sulli, from the garden. */
export const GARDEN: Clip = { id: "garden", title: "Sulli", line: "From the garden, which is also the office.", mp4: "/media/interviews/garden.mp4", poster: "/media/interviews/garden.jpg", seconds: 17 };

/** The two short ones. */
export const OUTTAKES: Clip[] = [
  { id: "dock", title: "Jack", line: "A plastic cup, a dock, and the harbour.", mp4: "/media/interviews/dock.mp4", poster: "/media/interviews/dock.jpg", seconds: 15 },
  { id: "hedge", title: "Jack", line: "By the hedge.", mp4: "/media/interviews/hedge.mp4", poster: "/media/interviews/hedge.jpg", seconds: 8 },
];
