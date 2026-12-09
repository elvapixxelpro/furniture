import React, { useState } from "react";
import { CheckCircle2, FilePlus2, MessageCircle } from "lucide-react";
import type { GiftSet } from "@/types/merch";
import { addRfqItem } from "@/lib/rfqCart";
import { formatRupiah, getStartingUnitPrice } from "@/lib/format";
import { buildWhatsAppUrl } from "@/lib/seo";

export function GiftSetAddButton({ giftSet }: { giftSet: GiftSet }) {
  const [added, setAdded] = useState(false);
  const startPrice = getStartingUnitPrice(giftSet.tieredPricing);

  const handleAdd = () => {
    addRfqItem({
      id: `${giftSet.sku}-Custom`,
      sku: giftSet.sku,
      name: giftSet.name,
      slug: giftSet.slug,
      kind: "gift-set",
      qty: giftSet.moq,
      moq: giftSet.moq,
      color: "Custom Sesuai Brand",
      brandingMethod: giftSet.brandingOptions[0] ?? "Custom Logo",
      unitPrice: startPrice,
      image: giftSet.coverImage,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 4000);
  };

  const waMsg = `Halo Sales NusaKado, saya ingin meminta penawaran untuk paket *${giftSet.name}* (${giftSet.sku}), perkiraan jumlah minimal ${giftSet.moq} paket (estimasi mulai ${formatRupiah(startPrice)}/paket).`;

  return (
    <div className="space-y-2.5">
      {added && (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-[#8d9059]/40 bg-[#f5eecd] px-3 py-2 text-xs text-[#4c392d]">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#717444]" />
            Paket masuk ke Daftar RFQ
          </span>
          <a href="/rfq-cart" className="font-bold underline">
            Buka RFQ
          </a>
        </div>
      )}
      <div className="flex flex-col gap-2 xl:flex-row">
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#654d3e] px-3 py-2 text-xs font-bold text-[#f5eecd] transition hover:bg-[#8d9059] hover:text-white"
        >
          <FilePlus2 className="h-3.5 w-3.5 shrink-0 text-[#c5c598]" />
          Tambah ke RFQ
        </button>
        <a
          href={buildWhatsAppUrl(waMsg)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#c5c598] bg-white px-3 py-2 text-xs font-bold text-[#654d3e] transition hover:bg-[#f5eecd]/60"
        >
          <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#717444]" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
