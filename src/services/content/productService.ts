import { getRepositoryProducts } from '@/services/content/contentRepository';
import type { GearProduct, ProductCategorySlug } from '@/types';

export type PriceBandFilter = 'all' | 'under100' | '100to200' | 'over200';

export interface ProductFilterOptions {
  query?: string;
  category?: ProductCategorySlug | 'all';
  brand?: string;
  priceBand?: PriceBandFilter;
}

export function getAllProducts(): GearProduct[] {
  return getRepositoryProducts();
}

export function getProductBySlug(slug: string | undefined): GearProduct | undefined {
  if (!slug) return undefined;
  return getRepositoryProducts().find((product) => product.slug === slug);
}

export function getProductBrands(): string[] {
  const set = new Set<string>();
  getRepositoryProducts().forEach((product) => set.add(product.brand));
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

export function hasPriceData(): boolean {
  return getRepositoryProducts().some(
    (product) => typeof product.priceNumeric === 'number',
  );
}

export function filterProducts(options: ProductFilterOptions): GearProduct[] {
  const {
    query = '',
    category = 'all',
    brand = 'all',
    priceBand = 'all',
  } = options;
  const normalized = query.trim().toLowerCase();

  return getRepositoryProducts().filter((product) => {
    if (category !== 'all' && product.category !== category) return false;
    if (brand !== 'all' && product.brand !== brand) return false;

    if (priceBand !== 'all') {
      if (typeof product.priceNumeric !== 'number') return false;
      if (priceBand === 'under100' && product.priceNumeric >= 100) return false;
      if (
        priceBand === '100to200' &&
        (product.priceNumeric < 100 || product.priceNumeric > 200)
      ) {
        return false;
      }
      if (priceBand === 'over200' && product.priceNumeric <= 200) return false;
    }

    if (!normalized) return true;
    return `${product.name} ${product.brand} ${product.category} ${product.description.en} ${product.description.fr}`
      .toLowerCase()
      .includes(normalized);
  });
}
