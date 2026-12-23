/**
 * The board on the coming-soon page: cafés in Victoria we want to switch, one at a time.
 * The founders keep this list: add, remove or fix names here. `logo` is a file under public/cafes
 * (shown in place of the name) and is set only once the café has said we may use it. `switched`
 * crosses the café off, also only with the café's say-so.
 */
export type BoardCafe = { name: string; logo?: string; switched?: boolean };

export const VICTORIA_CAFES: BoardCafe[] = [
  { name: "2% Jazz Coffee" },
  { name: "Bean Around the World" },
  { name: "Bear & Joey" },
  { name: "Bows & Arrows" },
  { name: "Bubby Rose's Bakery" },
  { name: "Caffe Fantastico" },
  { name: "Charelli's" },
  { name: "Cornerstone Café" },
  { name: "Crust Bakery" },
  { name: "Demitasse Café" },
  { name: "Discovery Coffee" },
  { name: "Esquimalt Roasting Co." },
  { name: "Fernwood Coffee" },
  { name: "Fol Epi" },
  { name: "Habit Coffee" },
  { name: "Hey Happy" },
  { name: "Hide + Seek Coffee" },
  { name: "Imagine Studio Café" },
  { name: "Level Ground" },
  { name: "Macchiato Caffè" },
  { name: "Mile Zero Coffee" },
  { name: "Mirage Coffee" },
  { name: "Moka House" },
  { name: "Murchie's" },
  { name: "Nourish Kitchen & Café" },
  { name: "Ottavio" },
  { name: "Oughtred Coffee & Tea" },
  { name: "Paradiso di Stelle" },
  { name: "Parsonage Café" },
  { name: "Piggy & Paisley" },
  { name: "Pure Vanilla" },
  { name: "Ruth & Dean" },
  { name: "Serious Coffee" },
  { name: "Shatterbox Coffee" },
  { name: "Sherwood" },
  { name: "Spiral Café" },
  { name: "Tre Fantastico" },
  { name: "Union Pacific Coffee" },
  { name: "Wildfire Bakery" },
];
