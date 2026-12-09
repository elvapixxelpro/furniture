import React from "react";
import { ArrowRight, Clock, Layers, Package } from "lucide-react";
import type { Product } from "@/types/merch";
import { formatRupiah, getLowestUnitPrice } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  const lowestPrice = getLowestUnitPrice(product.tieredPricing);

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#c5c598]/70 bg-white shadow-[0_2px_8px_rgba(101,77,62,0.05)] transition-all duration-300 lg:hover:-translate-y-1 hover:border-[#8d9059] hover:shadow-[0_18px_36px_-14px_rgba(101,77,62,0.16)]">
      <a
        href={`/produk/${product.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-[#f5eecd]"
      >
        <img
          src={product.coverImage}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#3b2c23]/65 via-black/10 to-transparent" />

        <div className="absolute inset-x-4 top-3.5 flex items-center justify-between gap-2">
          <span className="rounded-md bg-[#654d3e]/85 px-2.5 py-1 text-[11px] font-semibold text-[#f5eecd] backdrop-blur-sm">
            {product.category}
          </span>
          <span className="rounded-md border border-[#c5c598] bg-[#f5eecd] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#4c392d] shadow-sm">
            MOQ {product.moq}
          </span>
        </div>

        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-medium text-[#f5eecd]">
          <span className="rounded bg-black/45 px-2.5 py-0.5 font-mono text-[11px] backdrop-blur-sm">
            {product.sku}
          </span>
          <div className="flex items-center gap-1">
            {product.colors.slice(0, 4).map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="h-3.5 w-3.5 rounded-full border border-white/80 shadow-sm"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>
      </a>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <h3 className="line-clamp-2 text-base font-bold leading-snug text-[#4c392d] sm:text-lg">
            <a href={`/produk/${product.slug}`} className="hover:text-[#717444]">
              {product.name}
            </a>
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#755a49]">
            {product.subtitle}
          </p>

          <div className="mt-4 space-y-2 text-xs text-[#654d3e]">
            <div className="flex items-center gap-2.5">
              <Package className="h-4 w-4 shrink-0 text-[#717444]" />
              <span className="truncate font-medium text-[#4c392d]">{product.material}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Layers className="h-4 w-4 shrink-0 text-[#717444]" />
              <span className="truncate">{product.brandingOptions.join(" • ")}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-[#717444]" />
              <span className="truncate">{product.productionLeadTime}</span>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 border-t border-[#c5c598]/40 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="block text-[11px] font-medium uppercase tracking-wide text-[#8d9059]">
              Grosir mulai dari
            </span>
            <span className="text-base font-extrabold tabular-nums text-[#4c392d]">
              {formatRupiah(lowestPrice)}
              <span className="text-xs font-medium text-[#755a49]">/pcs</span>
            </span>
          </div>
          <a
            href={`/produk/${product.slug}`}
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#654d3e] px-4 py-2.5 text-xs font-semibold text-[#f5eecd] transition group-hover:bg-[#8d9059] group-hover:text-white sm:w-auto"
          >
            Lihat Detail
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
