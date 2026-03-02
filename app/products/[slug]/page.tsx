// app/products/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getProductBySlug, getReviewsByProduct, getProducts } from '@/lib/cosmic';
import { getRatingNumber, isCategoryObject } from '@/types';
import type { Product } from '@/types';
import StarRating from '@/components/StarRating';
import ReviewCard from '@/components/ReviewCard';
import ProductGallery from '@/components/ProductGallery';

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const reviews = await getReviewsByProduct(product.id);
  const avgRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + getRatingNumber(r.metadata?.rating), 0) /
        reviews.length
      : 0;

  const meta = product.metadata;
  const category = meta?.category;
  const categoryObj = isCategoryObject(category) ? category : null;
  const inStock = meta?.in_stock !== false;

  // Gather all images for gallery
  const allImages: { url: string; imgix_url: string }[] = [];
  if (meta?.featured_image) {
    allImages.push(meta.featured_image);
  }
  if (meta?.gallery && Array.isArray(meta.gallery)) {
    for (const img of meta.gallery) {
      if (img?.imgix_url && img.imgix_url !== meta.featured_image?.imgix_url) {
        allImages.push(img);
      }
    }
  }

  // Convert markdown description to simple HTML-like rendering
  const descriptionLines = (meta?.description || '').split('\n');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-charcoal-700 mb-8">
        <Link href="/" className="hover:text-amber-600 transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link
          href="/products"
          className="hover:text-amber-600 transition-colors"
        >
          Shop
        </Link>
        {categoryObj && (
          <>
            <span>/</span>
            <Link
              href={`/categories/${categoryObj.slug}`}
              className="hover:text-amber-600 transition-colors"
            >
              {categoryObj.title}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="text-amber-600 font-medium">{product.title}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Gallery */}
        <ProductGallery images={allImages} productTitle={product.title} />

        {/* Info */}
        <div>
          {categoryObj && (
            <Link
              href={`/categories/${categoryObj.slug}`}
              className="inline-block text-xs font-semibold text-amber-600 bg-amber-50 px-3 py-1 rounded-full mb-3 hover:bg-amber-100 transition-colors"
            >
              {categoryObj.title}
            </Link>
          )}

          <h1 className="text-3xl sm:text-4xl font-bold text-charcoal-900 mb-3">
            {product.title}
          </h1>

          {/* Rating */}
          {reviews.length > 0 && (
            <div className="flex items-center gap-2 mb-4">
              <StarRating rating={avgRating} size="md" />
              <span className="text-sm text-charcoal-700">
                {avgRating.toFixed(1)} ({reviews.length}{' '}
                {reviews.length === 1 ? 'review' : 'reviews'})
              </span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-3xl font-bold text-charcoal-900">
              ${meta?.price ?? 0}
            </span>
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                inStock
                  ? 'bg-green-50 text-green-700'
                  : 'bg-red-50 text-red-700'
              }`}
            >
              {inStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>

          {/* Specs */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            {meta?.scent_profile && (
              <div className="bg-amber-50 rounded-xl p-4">
                <p className="text-xs text-amber-600 font-semibold uppercase tracking-wider mb-1">
                  Scent Notes
                </p>
                <p className="text-sm text-charcoal-900 font-medium">
                  {meta.scent_profile}
                </p>
              </div>
            )}
            {meta?.burn_time && (
              <div className="bg-amber-50 rounded-xl p-4">
                <p className="text-xs text-amber-600 font-semibold uppercase tracking-wider mb-1">
                  Burn Time
                </p>
                <p className="text-sm text-charcoal-900 font-medium">
                  {meta.burn_time}
                </p>
              </div>
            )}
            {meta?.weight && (
              <div className="bg-amber-50 rounded-xl p-4">
                <p className="text-xs text-amber-600 font-semibold uppercase tracking-wider mb-1">
                  Weight
                </p>
                <p className="text-sm text-charcoal-900 font-medium">
                  {meta.weight}
                </p>
              </div>
            )}
            {categoryObj && (
              <div className="bg-amber-50 rounded-xl p-4">
                <p className="text-xs text-amber-600 font-semibold uppercase tracking-wider mb-1">
                  Category
                </p>
                <p className="text-sm text-charcoal-900 font-medium">
                  {categoryObj.title}
                </p>
              </div>
            )}
          </div>

          {/* Description */}
          {meta?.description && (
            <div className="prose prose-sm max-w-none text-charcoal-700 mb-8">
              {descriptionLines.map((line, i) => {
                const trimmed = line.trim();
                if (!trimmed) return <br key={i} />;
                if (trimmed.startsWith('### ')) {
                  return (
                    <h3
                      key={i}
                      className="text-lg font-semibold text-charcoal-900 mt-4 mb-2"
                    >
                      {trimmed.replace('### ', '')}
                    </h3>
                  );
                }
                if (trimmed.startsWith('## ')) {
                  return (
                    <h2
                      key={i}
                      className="text-xl font-bold text-charcoal-900 mt-4 mb-2"
                    >
                      {trimmed.replace('## ', '')}
                    </h2>
                  );
                }
                if (trimmed.startsWith('- ')) {
                  return (
                    <p key={i} className="ml-4 mb-1">
                      • {trimmed.replace('- ', '').replace(/\*\*(.*?)\*\*/g, '$1')}
                    </p>
                  );
                }
                return (
                  <p key={i} className="mb-2">
                    {trimmed.replace(/\*\*(.*?)\*\*/g, '$1')}
                  </p>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Reviews Section */}
      {reviews.length > 0 && (
        <section className="mt-16 sm:mt-20">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal-900 mb-6">
            Customer Reviews ({reviews.length})
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} showProduct={false} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}