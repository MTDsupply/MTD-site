import Link from "next/link";
import type { Product } from "@/lib/catalog/types";
import { HoverSwap } from "./HoverSwap";
import { CardPrice } from "./Price";
import { availabilityOf, availabilityShort } from "@/lib/availability";

/**
 * Catalogue card: the photograph is the card. A 2:3 studio shot on the dark
 * green sweep fills the tile; the category, SKU and name sit in white over the
 * back wall at the top; the availability line, the from-price and one paper
 * "Reserve"/"Order" button sit over the floor at the bottom, so the middle of
 * the tile is the product alone (the user found the chip and tagline over the
 * cup crowded, 2026-11-26). Hover fades to the second shot. The whole tile
 * links to the product page. The card is a container: below 240 px wide it
 * drops the SKU and tightens the type.
 */
export function ProductCard({
  product,
  priority = false,
  categoryName,
}: {
  product: Product;
  priority?: boolean;
  categoryName?: string;
}) {
  const href = `/products/${product.categorySlug}/${product.sku.toLowerCase()}`;
  const photo = product.photo ?? product.images[0] ?? null;
  const label = categoryName ?? (product.categorySlug === "lids" ? "lids" : product.categorySlug === "straws" ? "straws" : "hot cups");
  const availability = availabilityOf(product);
  const status = availabilityShort(product);

  return (
    <article className="shot-card @container relative aspect-[5/8] h-full w-full overflow-hidden sm:aspect-[2/3]" data-sku={product.sku} data-availability={availability} data-tone={product.categorySlug === "straws" ? "sky" : undefined}>
      {/* The photo well is 12% taller than the card and anchored above it, so the product sits in the middle band, clear of the text.
          Two-across phone cards lift it further so the product stands clear of the price line. */}
      <Link href={href} aria-label={product.name} className="absolute inset-0 block">
        {photo ? <HoverSwap front={photo} hover={product.hover} alt={product.name} priority={priority} aspect="" className="shot-well @max-[15rem]:!top-[-20%] @max-[15rem]:!h-[120%]" sizes="(min-width: 1024px) 33vw, 50vw" /> : null}
      </Link>

      {/* top: name and use, over the back wall */}
      <div className="card-top pointer-events-none absolute inset-x-0 top-0 p-3.5 @[15rem]:p-5 @[22rem]:p-6">
        <div className="flex items-baseline justify-between gap-3">
          <p className="t-label">{label}</p>
          <span className="sku hidden text-[11px] opacity-60 @[15rem]:inline">{product.sku}</span>
          {/* Narrow cards (phones, two across) carry the stock line up here so the product is clear of the price. */}
          <p className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.06em] opacity-85 @[15rem]:hidden">{status === "Available now" ? "In stock" : status.replace(/^Taking orders for /, "")}</p>
        </div>
        <h3 className="mt-1.5 text-[28px] leading-[0.92] text-white @[15rem]:mt-2 @[15rem]:text-[36px] @[22rem]:text-[44px]">
          {product.name}
        </h3>
      </div>

      {/* bottom: price, stock, order */}
      <div className="absolute inset-x-0 bottom-0 p-3.5 @[15rem]:p-5 @[22rem]:p-6">
        <div>
          <p className="pointer-events-none mb-1.5 hidden whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.1em] text-white/85 @[15rem]:block">{status}</p>
          <div className="pointer-events-none min-w-0">
            <CardPrice product={product} />
          </div>
          {availability !== "coming-soon" ? (
            <Link href={href} className="btn btn-order btn-sm mt-2 flex w-full justify-center py-2.5 @[15rem]:mt-4 @[15rem]:py-3">
              {availability === "reserve" ? "Reserve" : "Order"}
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}
