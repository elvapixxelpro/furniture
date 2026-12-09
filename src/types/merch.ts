export type ProductCategory =
  | "Drinkware"
  | "Stationery & Office"
  | "Tech & Gadget"
  | "Bags & Apparel"
  | "Eco-Friendly"
  | "Gift Set & Packaging";

export type UseCaseTag =
  | "Onboarding Kit"
  | "Seminar Kit"
  | "VIP Executive"
  | "Promosi Expo"
  | "Hampers";

export interface PriceTier {
  minQty: number;
  maxQty: number | null;
  price: number;
  label: string;
}

export interface ColorOption {
  name: string;
  hex: string;
}

export interface GalleryPhoto {
  src: string;
  caption: string;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  useCases: UseCaseTag[];
  material: string;
  dimensions: string;
  weight: string;
  colors: ColorOption[];
  brandingOptions: string[];
  printAreaGuide: string;
  moq: number;
  productionLeadTime: string;
  tieredPricing: PriceTier[];
  featured: boolean;
  coverImage: string;
  galleryImages: GalleryPhoto[];
  description: string;
  highlights: string[];
}

export interface GiftSet {
  id: string;
  sku: string;
  slug: string;
  name: string;
  subtitle: string;
  useCase: UseCaseTag;
  packaging: string;
  items: string[];
  brandingOptions: string[];
  moq: number;
  productionLeadTime: string;
  tieredPricing: PriceTier[];
  coverImage: string;
  featured: boolean;
}

export interface PortfolioWork {
  id: string;
  title: string;
  client: string;
  industry: string;
  city: string;
  quantity: string;
  brandingMethod: string;
  image: string;
  summary: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  category: "Panduan B2B" | "Teknik Cetak" | "Inspirasi Event";
  readTime: string;
  author: string;
  coverImage: string;
  excerpt: string;
  sections: { heading: string; body: string }[];
  highlights: string[];
  relatedProductSlug?: string;
}

export interface RfqCartItem {
  id: string;
  sku: string;
  name: string;
  slug: string;
  kind: "product" | "gift-set";
  qty: number;
  moq: number;
  color: string;
  brandingMethod: string;
  unitPrice: number;
  image: string;
}
