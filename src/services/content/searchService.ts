import {
  getRepositoryArticles,
  getRepositoryEvents,
  getRepositoryProducts,
} from '@/services/content/contentRepository';
import type { Article, GearProduct, MarathonEvent } from '@/types';

export interface SearchResults {
  articles: Article[];
  events: MarathonEvent[];
  products: GearProduct[];
  total: number;
}

export function searchAll(rawQuery: string): SearchResults {
  const normalized = rawQuery.trim().toLowerCase();
  const allArticles = getRepositoryArticles();
  const allEvents = getRepositoryEvents();
  const allProducts = getRepositoryProducts();

  if (!normalized) {
    return {
      articles: allArticles,
      events: allEvents,
      products: allProducts,
      total: allArticles.length + allEvents.length + allProducts.length,
    };
  }

  const articles = allArticles.filter((a) =>
    `${a.title.en} ${a.title.fr} ${a.excerpt.en} ${a.excerpt.fr} ${a.category} ${a.author} ${a.sourceName}`
      .toLowerCase()
      .includes(normalized),
  );

  const events = allEvents.filter((e) =>
    `${e.name} ${e.city.en} ${e.city.fr} ${e.country.en} ${e.country.fr} ${e.distanceCategory} ${e.raceType.en} ${e.raceType.fr}`
      .toLowerCase()
      .includes(normalized),
  );

  const products = allProducts.filter((p) =>
    `${p.name} ${p.brand} ${p.category} ${p.description.en} ${p.description.fr}`
      .toLowerCase()
      .includes(normalized),
  );

  return {
    articles,
    events,
    products,
    total: articles.length + events.length + products.length,
  };
}
