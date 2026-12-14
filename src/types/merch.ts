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

export interface ArticleSection {
  heading: string;
  body?: string;
  bullets?: { label?: string; text: string }[];
  ordered?: { label?: string; text: string }[];
  secondaryParagraph?: string;
  relatedArticleSlug?: string;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  focusKeyphrase: string;
  category: "Panduan B2B" | "Teknik Cetak" | "Inspirasi Event";
  readTime: string;
  author: string;
  reviewedBy: string;
  lastUpdated: string;
  schemaTypes: ("Article" | "HowTo" | "ItemList" | "FAQPage")[];
  coverImage: string;
  coverAlt: string;
  secondaryImage?: { src: string; alt: string };
  excerpt: string;
  sections: ArticleSection[];
  highlights: string[];
  faqs: ArticleFaq[];
  conclusion: string;
  recommendedArticleSlug?: string;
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
