import type { RfqCartItem } from "@/types/merch";

const STORAGE_KEY = "nusakado_rfq_cart_v1";
export const RFQ_CART_EVENT = "nusakado-rfq-updated";

export function readRfqCart(): RfqCartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as RfqCartItem[]) : [];
  } catch {
    return [];
  }
}

export function writeRfqCart(items: RfqCartItem[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent(RFQ_CART_EVENT));
}

export function addRfqItem(item: RfqCartItem): RfqCartItem[] {
  const current = readRfqCart();
  const idx = current.findIndex(
    (c) =>
      c.sku === item.sku &&
      c.color === item.color &&
      c.brandingMethod === item.brandingMethod
  );
  if (idx >= 0) {
    current[idx] = {
      ...current[idx],
      qty: current[idx].qty + item.qty,
      unitPrice: item.unitPrice,
    };
  } else {
    current.push(item);
  }
  writeRfqCart(current);
  return current;
}

export function updateRfqItemQty(id: string, qty: number): RfqCartItem[] {
  const current = readRfqCart().map((item) =>
    item.id === id ? { ...item, qty: Math.max(item.moq, qty) } : item
  );
  writeRfqCart(current);
  return current;
}

export function removeRfqItem(id: string): RfqCartItem[] {
  const current = readRfqCart().filter((item) => item.id !== id);
  writeRfqCart(current);
  return current;
}

export function clearRfqCart(): void {
  writeRfqCart([]);
}
