import { getProducts, getCategories, getReviews } from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';
import type { Product, Review, Category } from '@/types';
import { getRatingNumber, isCategoryObject } from '@/types';
import ProductsFilter from '@/components/ProductsFilter';

function computeRatings(reviews: Review[]) {
  const map: Record<string, { total: number; count: number }> = {};
  for (const r of reviews) {
    const prod = r.metadata?.product;
    if (prod && typeof prod === 'object' && 'id' in prod) {
      const id = (prod as Product).id;
      const entry = map[id] ?? { total: 0, count: 0 };
      entry.total += getRatingNumber(r.metadata?.rating);
      entry.count += 1;
      map[id] = entry;
    }
  }
  return map;
}

export const metadata = {
  title: 'Shop All Candles | Ember & Glow',
  description: 'Browse our complete collection of hand-poured candles.',
};

export default async function ProductsPage() {
  const [products, categories, reviews] = await Promise.all([
    getProducts(),
    getCategories(),
    getReviews(),
  ]);

  const ratings = computeRatings(reviews);

  // Serialize for client filter
  const serializedProducts = products.map((p) => ({
    ...p,
    categorySlug: isCategoryObject(p.metadata?.category)
      ? p.metadata.category.slug
      : undefined,
    avgRating: ratings[p.id]
      ? ratings[p.id]!.total / ratings[p.id]!.count
      : undefined,
    reviewCount: ratings[p.id]?.count,
  }));

  const serializedCategories = categories.map((c) => ({
    id: c.id,
    slug: c.slug,
    name: c.metadata?.name || c.title,
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-charcoal-900">
          All Candles
        </h1>
        <p className="text-charcoal-700 mt-2">
          Browse our complete collection of hand-poured candles
        </p>
      </div>

      <ProductsFilter
        products={serializedProducts}
        categories={serializedCategories}
      />
    </div>
  );
}