import type { Category, Product } from "@/lib/catalog/types";

/**
 * The three states the brief gives every product (section 6.7), derived from
 * the catalogue rather than stored twice: a coming-soon category is
 * "coming-soon", a live category waiting on stock (restockWhen set, edited on
 * /admin/stock) is "reserve", and a live category with stock is "available".
 * Nothing that is not "available" ever shows "add to cart" or "buy now";
 * "reserve" takes an order for the restock month instead.
 */
export type Availability = "available" | "reserve" | "coming-soon";

export function availabilityOf(c: Pick<Category, "status" | "restockWhen"> | Pick<Product, "status" | "restockWhen">): Availability {
  if (c.status !== "live") return "coming-soon";
  return c.restockWhen ? "reserve" : "available";
}

/** The label on a card or button: "Taking orders for mid-December", "Available", "Coming soon". */
export function availabilityLabel(c: Pick<Category, "status" | "restockWhen"> | Pick<Product, "status" | "restockWhen">): string {
  const a = availabilityOf(c);
  if (a === "coming-soon") return "Coming soon";
  if (a === "reserve") return `Taking orders for ${c.restockWhen}`;
  return "Available now";
}

/** What the primary button says for each state; null when there is no button. */
export function buyLabel(c: Pick<Category, "status" | "restockWhen"> | Pick<Product, "status" | "restockWhen">): string | null {
  const a = availabilityOf(c);
  if (a === "coming-soon") return null;
  if (a === "reserve") return `Reserve for ${c.restockWhen}`;
  return "Add to cart";
}

const MONTHS: Record<string, string> = { January: "Jan", February: "Feb", March: "Mar", April: "Apr", August: "Aug", September: "Sept", October: "Oct", November: "Nov", December: "Dec" };

/** The same label with the month abbreviated, for the catalogue tiles where it has one line. */
export function availabilityShort(c: Pick<Category, "status" | "restockWhen"> | Pick<Product, "status" | "restockWhen">): string {
  return availabilityLabel(c).replace(/\b(January|February|March|April|August|September|October|November|December)\b/, (m) => MONTHS[m] ?? m);
}
