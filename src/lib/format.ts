import type { PriceTier } from "@/types/merch";

export function formatRupiah(amount: number): string {
  if (amount === 0) return "Hubungi Sales";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getLowestUnitPrice(tiers: PriceTier[]): number {
  if (!tiers.length) return 0;
  return Math.min(...tiers.map((t) => t.price));
}

export function getStartingUnitPrice(tiers: PriceTier[]): number {
  if (!tiers.length) return 0;
  return tiers[0].price;
}

export function getTierForQty(tiers: PriceTier[], qty: number): PriceTier {
  const sorted = [...tiers].sort((a, b) => a.minQty - b.minQty);
  let matched = sorted[0];
  for (const tier of sorted) {
    if (qty >= tier.minQty) {
      matched = tier;
    }
  }
  return matched;
}
