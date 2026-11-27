/**
 * The street interviews: the founders at the Inner Harbour with a cooler of
 * freezies and an "answer 4 questions, get a freezie" sign, asking people
 * whether they would pay a little more for a cup that composts at home. The
 * clips are the founders' own social edits (captions burnt in, the old end
 * card trimmed), encoded to 576×1024 MP4 in public/media/interviews (WebM came out larger, so there is none); originals in
 * docs/brand/interviews. The quote under each is a line from the clip's own
 * captions, never paraphrased.
 */
export type Interview = {
  id: string;
  name: string;
  quote: string;
  mp4: string;
  poster: string;
  seconds: number;
};

export const INTERVIEWS: Interview[] = [
  { id: "sydney", name: "Sydney", quote: "Compostable for sure.", mp4: "/media/interviews/sydney.mp4", poster: "/media/interviews/sydney.jpg", seconds: 22 },
  { id: "christina", name: "Christina and Valentina", quote: "Compostable? Yes.", mp4: "/media/interviews/christina.mp4", poster: "/media/interviews/christina.jpg", seconds: 20 },
  { id: "cassidy", name: "Cassidy and Ariel", quote: "Absolutely, yeah.", mp4: "/media/interviews/cassidy.mp4", poster: "/media/interviews/cassidy.jpg", seconds: 20 },
];
