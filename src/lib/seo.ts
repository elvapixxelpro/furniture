import type { Article, Product } from "@/types/merch";
import { getLowestUnitPrice, getStartingUnitPrice } from "./format";

export const SITE_URL = import.meta.env.PUBLIC_SITE_URL || "https://nusakadomalang.vercel.app";
export const SITE_NAME = "NusaKado";
export const WHATSAPP_NUMBER = "62895637280400";
export const CONTACT_EMAIL = "sales@nusakadomalang.vercel.app";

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

export function buildArticleJsonLd(article: Article) {
  const url = `${SITE_URL}/artikel/${article.slug}`;
  const schemas: Record<string, unknown>[] = [];

  if (article.schemaTypes.includes("Article")) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.metaDescription,
      image: [`${SITE_URL}${article.coverImage}`],
      dateModified: article.lastUpdated,
      datePublished: article.lastUpdated,
      author: {
        "@type": "Person",
        name: article.author,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
      },
      mainEntityOfPage: url,
    });
  }

  if (article.schemaTypes.includes("HowTo")) {
    const howToSection = article.sections.find((s) => s.ordered?.length);
    schemas.push({
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: article.title,
      description: article.metaDescription,
      image: `${SITE_URL}${article.coverImage}`,
      step: (howToSection?.ordered ?? []).map((st, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        name: st.label ?? `Langkah ${idx + 1}`,
        text: st.text,
      })),
    });
  }

  if (article.schemaTypes.includes("ItemList")) {
    const listItems = article.sections.flatMap((s) => s.ordered ?? []);
    schemas.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: article.title,
      description: article.metaDescription,
      itemListElement: listItems.map((it, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: it.label ?? it.text,
        description: it.text,
      })),
    });
  }

  if (article.schemaTypes.includes("FAQPage") && article.faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: article.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer,
        },
      })),
    });
  }

  return schemas;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
