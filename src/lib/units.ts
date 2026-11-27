import type { Product } from "@/lib/catalog/types";
import type { Unit } from "@/lib/store/cart";

/** Server-safe: "pack-100" -> 100, "case" -> null. */
export function packCountOf(unit: Unit | string): number | null {
  const m = /^pack-(\d+)$/.exec(unit);
  return m ? Number(m[1]) : null;
}

export type UnitInfo = { unit: Unit; count: number; price: number; label: string; kind: "pack" | "case" };

/** True when the product is sold by the case at all; the straws come in packs only (caseCount 0). */
export function hasCase(product: Product): boolean {
  return product.caseCount > 0 && product.casePrice > 0;
}

/** The word for one of them: cup, lid or straw. */
export function productNoun(product: Product): "cup" | "lid" | "straw" {
  return product.categorySlug === "lids" ? "lid" : product.categorySlug === "straws" ? "straw" : "cup";
}

/** Every purchasable unit for a product: each pack tier, then the case where there is one. */
export function unitsFor(product: Product): UnitInfo[] {
  const packs = (product.packs?.length ? product.packs : [{ count: product.packCount, price: product.packPrice }])
    .slice()
    .sort((a, b) => a.count - b.count)
    .map<UnitInfo>((t) => ({
      unit: `pack-${t.count}` as Unit,
      count: t.count,
      price: t.price,
      label: `Pack of ${t.count.toLocaleString("en-CA")}`,
      kind: "pack",
    }));
  if (!hasCase(product)) return packs;
  return [
    ...packs,
    {
      unit: "case",
      count: product.caseCount,
      price: product.casePrice,
      label: `Case of ${product.caseCount.toLocaleString("en-CA")}`,
      kind: "case",
    },
  ];
}

/** Resolves a cart unit against a product; falls back to the smallest pack (or the largest, for "case" on a pack-only product). */
export function unitInfo(product: Product, unit: Unit): UnitInfo {
  const all = unitsFor(product);
  if (unit === "case") return all[all.length - 1];
  const n = packCountOf(unit);
  return all.find((u) => u.kind === "pack" && u.count === n) ?? all[0];
}

export function smallestPack(product: Product): UnitInfo {
  return unitsFor(product)[0];
}
