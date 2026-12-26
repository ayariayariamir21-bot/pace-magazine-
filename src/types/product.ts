import type { LocalizedText } from '@/types/common';

export type ProductCategorySlug =
  | 'shoes'
  | 'trail_shoes'
  | 'watches'
  | 'apparel'
  | 'headphones'
  | 'accessories'
  | 'recovery'
  | 'nutrition';

export interface ProductSpec {
  label: LocalizedText;
  value: LocalizedText;
}

export interface GearProduct {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategorySlug;
  imageUrl: string;
  imageAlt: LocalizedText;
  description: LocalizedText;
  releaseInfo: LocalizedText;
  priceIndicator: string;
  priceNumeric?: number;
  currency?: string;
  specs: ProductSpec[];
  pros?: LocalizedText[];
  cons?: LocalizedText[];
  manufacturerUrl?: string;
  sourceName?: string;
  isDemo: boolean;
  officialNote: LocalizedText;
}
