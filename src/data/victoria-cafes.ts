/**
 * The board on the coming-soon page: cafés in Victoria we want to switch, one at a time.
 * The founders keep this list: add, remove or fix names here. `logo` is a file under public/cafes,
 * shown in place of the name. The logos were taken from each café's own website on 2026-12-23 at the
 * user's request, without asking the cafés, for the independents only (the chains stay as names): take
 * one down at once if its café asks. `switched` ticks the café off, only with the café's say-so.
 */
export type BoardCafe = { name: string; logo?: string; /** The logo is white, so its tile is ink. */ dark?: boolean; switched?: boolean };

export const VICTORIA_CAFES: BoardCafe[] = [
  { name: "2% Jazz Coffee", logo: "/cafes/2-percent-jazz.png" },
  { name: "Bean Around the World" },
  { name: "Bear & Joey" },
  { name: "Bows Coffee Roasters", logo: "/cafes/bows-and-arrows.png", dark: true },
  { name: "Bubby Rose's Bakery" },
  { name: "Caffe Fantastico", logo: "/cafes/caffe-fantastico.png" },
  { name: "Charelli's" },
  { name: "Cornerstone Café" },
  { name: "Crust Bakery", logo: "/cafes/crust-bakery.png" },
  { name: "Demitasse Café" },
  { name: "Discovery Coffee", logo: "/cafes/discovery.png", dark: true },
  { name: "Esquimalt Roasting Co.", logo: "/cafes/esquimalt-roasting.png" },
  { name: "Fernwood Coffee", logo: "/cafes/fernwood-coffee.svg" },
  { name: "Fol Epi", logo: "/cafes/fol-epi.webp" },
  { name: "Habit Coffee", logo: "/cafes/habit.png", dark: true },
  { name: "Hey Happy", logo: "/cafes/hey-happy.png" },
  { name: "Hide + Seek Coffee", logo: "/cafes/hide-and-seek.png" },
  { name: "Imagine Studio Café" },
  { name: "Level Ground", logo: "/cafes/level-ground.png" },
  { name: "Macchiato Caffè" },
  { name: "Mile Zero Coffee", logo: "/cafes/mile-zero.webp" },
  { name: "Mirage Coffee" },
  { name: "Moka House", logo: "/cafes/moka-house.webp" },
  { name: "Murchie's" },
  { name: "Nourish Kitchen & Café" },
  { name: "Ottavio" },
  { name: "Oughtred Coffee & Tea", logo: "/cafes/oughtred.png", dark: true },
  { name: "Paradiso di Stelle" },
  { name: "Parsonage Café" },
  { name: "Piggy & Paisley" },
  { name: "Pure Vanilla" },
  { name: "Ruth & Dean", logo: "/cafes/ruth-and-dean.webp", dark: true },
  { name: "Serious Coffee" },
  { name: "Shatterbox Coffee" },
  { name: "Sherwood" },
  { name: "Spiral Café" },
  { name: "Tre Fantastico" },
  { name: "Union Pacific Coffee" },
  { name: "Wildfire Bakery", logo: "/cafes/wildfire.png" },
];
