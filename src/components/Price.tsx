"use client";
import { useMode } from "@/lib/store/mode";
import { money, unitMoney, count } from "@/lib/format";
import { unitsFor, hasCase, productNoun } from "@/lib/units";
import { bulkCasesFor } from "@/lib/pricing";
import type { Product } from "@/lib/catalog/types";

/** Price block that follows the Business/Consumer toggle. */
export function Price({ product, size = "md", detail = true }: { product: Product; size?: "sm" | "md" | "lg"; detail?: boolean }) {
  const mode = useMode();
  const big = size === "lg" ? "text-2xl" : size === "sm" ? "text-base" : "text-lg";
  const units = unitsFor(product);
  const packs = units.filter((u) => u.kind === "pack");
  const smallest = packs[0];
  const largest = packs[packs.length - 1];
  const volume =
    product.bulkUnitPrice != null ? (
      <>
        {unitMoney(product.bulkUnitPrice)} per unit from {count(bulkCasesFor(product))} cases
      </>
    ) : null;

  if (mode === "business" && hasCase(product)) {
    return (
      <div className="tnum">
        <div className={`${big} font-medium`}>
          {money(product.casePrice)} <span className="text-sm font-normal text-soil/70">per case of {count(product.caseCount)}</span>
        </div>
        <div className="text-sm text-soil/70">
          {unitMoney(product.unitPrice)} per unit
          {volume && detail ? <> · {volume}</> : null}
        </div>
      </div>
    );
  }
  return (
    <div className="tnum">
      <div className={`${big} font-medium`}>
        {money(smallest.price)} <span className="text-sm font-normal text-soil/70">per pack of {count(smallest.count)}</span>
      </div>
      {detail ? (
        <div className="text-sm text-soil/70">
          {unitMoney(smallest.price / smallest.count)} per unit
          {largest !== smallest ? <> · from {unitMoney(largest.price / largest.count)} in packs of {count(largest.count)}</> : null}
          {hasCase(product) ? <> · {money(product.casePrice)} per case of {count(product.caseCount)}</> : null}
          {volume ? <> · {volume}</> : null}
        </div>
      ) : hasCase(product) ? (
        <div className="text-sm text-soil/70">or {money(product.casePrice)} per case of {count(product.caseCount)}</div>
      ) : null}
    </div>
  );
}

export function PriceFrom({ product }: { product: Product }) {
  const mode = useMode();
  const smallest = unitsFor(product)[0];
  const byCase = mode === "business" && hasCase(product);
  const v = byCase ? product.casePrice : smallest.price;
  const per = byCase ? `case of ${count(product.caseCount)}` : `pack of ${count(smallest.count)}`;
  return (
    <span className="tnum">
      From {money(v)} <span className="text-soil/70">per {per}</span>
    </span>
  );
}

/**
 * The one price line on a catalogue card. Business: the per-unit price by the
 * case. Consumer: the smallest pack. Bone on the photo cards, so no colour
 * classes here; the card sets the colour.
 */
export function CardPrice({ product }: { product: Product }) {
  const mode = useMode();
  const smallest = unitsFor(product)[0];
  const noun = productNoun(product);
  if (!hasCase(product)) {
    return (
      <p className="tnum whitespace-nowrap text-[14px] font-medium text-white @[15rem]:text-[15px]">
        from {money(smallest.price)} <span className="hidden font-normal opacity-70 @[15rem]:inline">· pack of {count(smallest.count)}</span>
      </p>
    );
  }
  if (mode === "business") {
    return (
      <p className="tnum whitespace-nowrap text-[14px] font-medium text-white @[15rem]:text-[15px]">
        from {unitMoney(product.unitPrice)} a {noun} <span className="hidden font-normal opacity-70 @[15rem]:inline">· case of {count(product.caseCount)}</span>
      </p>
    );
  }
  return (
    <p className="tnum text-[14px] font-medium text-white @[15rem]:text-[15px]">
      {money(smallest.price)} <span className="hidden font-normal opacity-70 @[15rem]:inline">· pack of {count(smallest.count)}</span>
    </p>
  );
}
