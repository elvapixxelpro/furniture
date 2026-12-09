import type { Product } from "@/types/merch";
import { getLowestUnitPrice, getStartingUnitPrice } from "./format";

export const SITE_URL = import.meta.env.PUBLIC_SITE_URL || "https://nusakado.id";
export const SITE_NAME = "NusaKado";
export const WHATSAPP_NUMBER = "6288989643555";
export const CONTACT_EMAIL = "sales@nusakado.id";

export function buildProductJsonLd(product: Product) {
  const lowPrice = getLowestUnitPrice(product.tieredPricing);
  const highPrice = getStartingUnitPrice(product.tieredPricing);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    sku: product.sku,
    name: product.name,
    description: product.subtitle,
    image: `${SITE_URL}${product.coverImage}`,
    material: product.material,
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
    },
    offers: {
      "@type": "AggregateOffer",
      url: `${SITE_URL}/produk/${product.slug}`,
      priceCurrency: "IDR",
      lowPrice,
      highPrice,
      offerCount: product.tieredPricing.length,
      availability: "https://schema.org/InStock",
    },
  };
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
