import Link from 'next/link';
import { getProducts, getCategories, getReviews } from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';
import CategoryCard from '@/components/CategoryCard';
import ReviewCard from '@/components/ReviewCard';
import { getRatingNumber, isCategoryObject } from '@/types';
import type { Product, Review } from '@/types';

// Helper: compute average ratings per product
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

export default async function HomePage() {
  const [products, categories, reviews] = await Promise.all([
    getProducts(),
    getCategories(),
    getReviews(),
  ]);

  const ratings = computeRatings(reviews);

  // Featured: first 4 products
  const featured = products.slice(0, 4);

  // Featured reviews
  const featuredReviews = reviews.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-amber-50 via-cream-50 to-amber-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-amber-600 font-semibold text-sm uppercase tracking-widest mb-3">
                Hand-Poured with Love
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-charcoal-900 leading-tight">
                Warm Your Space,
                <br />
                <span className="text-amber-600">Calm Your Mind</span>
              </h1>
              <p className="mt-5 text-charcoal-700 text-lg leading-relaxed max-w-lg">
                Discover hand-poured scented candles, whimsical novelty designs,
                and curated gift sets crafted from premium soy wax and essential
                oils.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/products" className="btn-primary">
                  Shop All Candles
                </Link>
                <Link href="/categories" className="btn-secondary">
                  Browse Categories
                </Link>
              </div>
            </div>

            {/* Hero image collage */}
            <div className="hidden lg:grid grid-cols-2 gap-4">
              {featured.slice(0, 4).map((product, idx) => {
                const img = product.metadata?.featured_image?.imgix_url;
                if (!img) return null;
                return (
                  <div
                    key={product.id}
                    className={`rounded-2xl overflow-hidden shadow-lg ${
                      idx === 0 ? 'row-span-2' : ''
                    }`}
                  >
                    <img
                      src={`${img}?w=500&h=${idx === 0 ? 700 : 340}&fit=crop&auto=format,compress`}
                      alt={product.title}
                      width={250}
                      height={idx === 0 ? 350 : 170}
                      className="w-full h-full object-cover"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Decorative blur */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-200/40 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-amber-300/30 rounded-full blur-3xl" />
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-charcoal-900">
            Shop by Category
          </h2>
          <p className="text-charcoal-700 mt-2">
            Find the perfect candle for every mood and occasion
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => {
            const count = products.filter((p) => {
              const c = p.metadata?.category;
              return isCategoryObject(c) && c.id === cat.id;
            }).length;
            return (
              <CategoryCard
                key={cat.id}
                category={cat}
                productCount={count}
              />
            );
          })}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-charcoal-900">
                Our Candles
              </h2>
              <p className="text-charcoal-700 mt-2">
                Premium hand-poured candles for every space
              </p>
            </div>
            <Link
              href="/products"
              className="hidden sm:inline-flex text-amber-600 hover:text-amber-700 font-medium text-sm transition-colors"
            >
              View All →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product) => {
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
          <div className="mt-8 text-center sm:hidden">
            <Link href="/products" className="btn-primary">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      {featuredReviews.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal-900">
              What Our Customers Say
            </h2>
            <p className="text-charcoal-700 mt-2">
              Real reviews from candle lovers
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/reviews" className="btn-secondary">
              Read All Reviews
            </Link>
          </div>
        </section>
      )}
    </>
  );
}