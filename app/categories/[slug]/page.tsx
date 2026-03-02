// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  getCategoryBySlug,
  getProductsByCategory,
  getCategories,
  getReviews,
} from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';
import type { Product, Review } from '@/types';
import { getRatingNumber } from '@/types';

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

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const [products, reviews] = await Promise.all([
    getProductsByCategory(category.id),
    getReviews(),
  ]);

  const ratings = computeRatings(reviews);

  const imageUrl = category.metadata?.image?.imgix_url;

  return (
    <div>
      {/* Hero Banner */}
      <div className="relative h-48 sm:h-64 bg-gradient-to-br from-amber-100 to-amber-200 overflow-hidden">
        {imageUrl && (
          <img
            src={`${imageUrl}?w=1600&h=500&fit=crop&auto=format,compress`}
            alt={category.metadata?.name || category.title}
            width={800}
            height={250}
            className="w-full h-full object-cover opacity-60"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 text-sm text-cream-200 mb-2">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/categories"
              className="hover:text-white transition-colors"
            >
              Categories
            </Link>
            <span>/</span>
            <span className="text-white font-medium">
              {category.metadata?.name || category.title}
            </span>
          </nav>
          <h1 className="text-2xl sm:text-4xl font-bold text-white">
            {category.metadata?.name || category.title}
          </h1>
          {category.metadata?.description && (
            <p className="text-cream-200 mt-1 max-w-2xl">
              {category.metadata.description}
            </p>
          )}
        </div>
      </div>

      {/* Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        {products.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-5xl mb-4">🕯️</p>
            <p className="text-charcoal-700 text-lg">
              No products in this category yet.
            </p>
            <Link href="/products" className="btn-primary mt-6 inline-block">
              Browse All Products
            </Link>
          </div>
        ) : (
          <>
            <p className="text-charcoal-700 mb-6">
              {products.length} {products.length === 1 ? 'product' : 'products'}
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => {
                const r = ratings[product.id];
                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    averageRating={r ? r.total / r.count : undefined}
                    reviewCount={r ? r.count : undefined}
                  />
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}