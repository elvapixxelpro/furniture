import React, { useMemo, useState } from "react";
import {
  Calculator,
  CheckCircle2,
  FilePlus2,
  MessageCircle,
  Palette,
  Sparkles,
} from "lucide-react";
import type { Product } from "@/types/merch";
import { formatRupiah, getTierForQty } from "@/lib/format";
import { addRfqItem } from "@/lib/rfqCart";
import { buildWhatsAppUrl } from "@/lib/seo";

export function ProductPriceCalculator({ product }: { product: Product }) {
  const [qty, setQty] = useState<number>(product.moq);
  const [selectedColor, setSelectedColor] = useState<string>(
    product.colors[0]?.name ?? "Standar"
  );
  const [selectedBranding, setSelectedBranding] = useState<string>(
    product.brandingOptions[0] ?? "Custom Logo"
  );
  const [addedBanner, setAddedBanner] = useState(false);

  const safeQty = Number.isFinite(qty) && qty >= product.moq ? qty : product.moq;

  const activeTier = useMemo(
    () => getTierForQty(product.tieredPricing, safeQty),
    [product.tieredPricing, safeQty]
  );

  const estimatedTotal = safeQty * activeTier.price;

  const whatsappText = `Halo Tim Sales NusaKado, saya tertarik meminta penawaran produk:\n• Produk: ${product.name} (${product.sku})\n• Jumlah: ${safeQty} pcs\n• Warna: ${selectedColor}\n• Metode Branding: ${selectedBranding}\n• Estimasi Harga: ${formatRupiah(activeTier.price)}/pcs (Total ± ${formatRupiah(estimatedTotal)})\nMohon info penawaran resmi & digital mockupnya.`;

  const handleAddToRfq = () => {
    addRfqItem({
      id: `${product.sku}-${selectedColor}-${selectedBranding}`,
      sku: product.sku,
      name: product.name,
      slug: product.slug,
      kind: "product",
      qty: safeQty,
      moq: product.moq,
      color: selectedColor,
      brandingMethod: selectedBranding,
      unitPrice: activeTier.price,
      image: product.coverImage,
    });
    setAddedBanner(true);
    setTimeout(() => setAddedBanner(false), 4500);
  };

  return (
    <div
      id="kalkulator-rfq"
      className="rounded-2xl border border-[#c5c598]/80 bg-white p-5 shadow-md sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#c5c598]/40 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#717444]">
            <Calculator className="h-3.5 w-3.5" />
            Kalkulator Harga Grosir
          </span>
          <h2 className="text-lg font-extrabold text-[#4c392d]">
            Simulasi Estimasi &amp; RFQ
          </h2>
        </div>
        <span className="rounded-full bg-[#f5eecd] px-3 py-1 font-mono text-xs font-bold text-[#654d3e] ring-1 ring-[#c5c598]">
          MOQ {product.moq} pcs
        </span>
      </div>

      {/* Tiered Pricing Table */}
      <div className="mt-4">
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#755a49]">
          Tabel Harga Bertingkat (Tiered Pricing)
        </p>
        <div className="grid grid-cols-3 gap-2">
          {product.tieredPricing.map((tier) => {
            const isCurrent = activeTier.label === tier.label;
            return (
              <button
                key={tier.label}
                type="button"
                onClick={() => setQty(tier.minQty)}
                className={`rounded-xl border p-2.5 text-left transition ${
                  isCurrent
                    ? "border-[#8d9059] bg-[#f5eecd]/80 ring-1 ring-[#8d9059]/30"
                    : "border-[#c5c598]/60 bg-[#fcfaf2] hover:border-[#8d9059]"
                }`}
              >
                <span className="block text-[11px] font-semibold text-[#755a49]">
                  {tier.label}
                </span>
                <span className="mt-0.5 block text-sm font-extrabold tabular-nums text-[#4c392d]">
                  {formatRupiah(tier.price)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quantity Input */}
      <div className="mt-4">
        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#654d3e]">
          1. Jumlah Pesanan (Minimal {product.moq} pcs)
        </label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={product.moq}
            step={10}
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            aria-label="Jumlah pesanan"
            className="w-full rounded-xl border border-[#c5c598] bg-[#fcfaf2] px-3.5 py-2.5 font-mono text-sm font-bold text-[#4c392d] focus:border-[#8d9059] focus:bg-white focus:outline-none"
          />
          <span className="shrink-0 text-xs font-semibold text-[#755a49]">pcs</span>
        </div>
      </div>

      {/* Color Selection */}
      <div className="mt-4">
        <label className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#654d3e]">
          <Palette className="h-3.5 w-3.5 text-[#717444]" />
          2. Pilihan Warna: <span className="text-[#4c392d]">{selectedColor}</span>
        </label>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((c) => {
            const active = selectedColor === c.name;
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => setSelectedColor(c.name)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-[#8d9059] bg-[#f5eecd] text-[#4c392d] ring-1 ring-[#8d9059]/30"
                    : "border-[#c5c598]/70 bg-white text-[#654d3e] hover:border-[#8d9059]"
                }`}
              >
                <span
                  className="h-3 w-3 rounded-full border border-[#c5c598]"
                  style={{ backgroundColor: c.hex }}
                />
                {c.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Branding Option */}
      <div className="mt-4">
        <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#654d3e]">
          <Sparkles className="h-3.5 w-3.5 text-[#717444]" />
          3. Metode Branding / Cetak
        </label>
        <select
          value={selectedBranding}
          onChange={(e) => setSelectedBranding(e.target.value)}
          aria-label="Pilih metode branding"
          className="w-full rounded-xl border border-[#c5c598] bg-[#fcfaf2] px-3.5 py-2.5 text-sm font-medium text-[#4c392d] focus:border-[#8d9059] focus:bg-white focus:outline-none"
        >
          {product.brandingOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      {/* Real-time Estimation Box */}
      <div className="mt-5 rounded-2xl border border-[#c5c598]/70 bg-[#f5eecd]/70 p-4">
        <div className="flex items-center justify-between text-xs text-[#654d3e]">
          <span>Harga Satuan ({activeTier.label})</span>
          <span className="font-bold tabular-nums text-[#4c392d]">
            {formatRupiah(activeTier.price)} / pcs
          </span>
        </div>
        <div className="mt-2 flex items-baseline justify-between border-t border-[#c5c598]/60 pt-2">
          <span className="text-xs font-bold text-[#4c392d]">
            Estimasi Total ({safeQty} pcs)
          </span>
          <span className="text-lg font-extrabold tabular-nums text-[#654d3e]">
            {formatRupiah(estimatedTotal)}
          </span>
        </div>
        <p className="mt-1.5 text-[11px] leading-relaxed text-[#755a49]">
          *Estimasi belum termasuk PPN &amp; ongkos kirim. Harga final dikirimkan via
          Quotation Resmi.
        </p>
      </div>

      {addedBanner && (
        <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[#8d9059]/40 bg-[#f5eecd] px-3.5 py-2.5 text-xs text-[#4c392d]">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <CheckCircle2 className="h-4 w-4 text-[#717444]" />
            Ditambahkan ke Daftar RFQ!
          </span>
          <a href="/rfq-cart" className="font-bold text-[#654d3e] underline">
            Lihat Daftar RFQ
          </a>
        </div>
      )}

      {/* Action CTAs */}
      <div className="mt-4 flex flex-col gap-2.5">
        <button
          type="button"
          onClick={handleAddToRfq}
          className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#654d3e] px-4 py-3 text-sm font-bold text-[#f5eecd] shadow-sm transition hover:bg-[#4c392d]"
        >
          <FilePlus2 className="h-4 w-4 text-[#c5c598]" />
          Tambah ke Daftar Penawaran (RFQ)
        </button>
        <a
          href={buildWhatsAppUrl(whatsappText)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#8d9059]/60 bg-[#f5eecd]/70 px-4 py-2.5 text-xs font-bold text-[#4c392d] transition hover:bg-[#c5c598]/40"
        >
          <MessageCircle className="h-4 w-4 text-[#717444]" />
          Tanya &amp; Minta Mockup via WhatsApp
        </a>
      </div>
    </div>
  );
}
