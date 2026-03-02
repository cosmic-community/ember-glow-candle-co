import Link from 'next/link';
import type { Product } from '@/types';
import { isCategoryObject } from '@/types';
import StarRating from '@/components/StarRating';

interface ProductCardProps {
  product: Product;
  averageRating?: number;
  reviewCount?: number;
}

export default function ProductCard({
  product,
  averageRating,
  reviewCount,
}: ProductCardProps) {
  const imageUrl = product.metadata?.featured_image?.imgix_url;
  const price = product.metadata?.price ?? 0;
  const inStock = product.metadata?.in_stock !== false;
  const category = product.metadata?.category;
  const categoryTitle = isCategoryObject(category) ? category.title : undefined;
  const scent = product.metadata?.scent_profile;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-amber-50 hover:border-amber-200 flex flex-col"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-cream-100">
        {imageUrl ? (
          <img
            src={`${imageUrl}?w=600&h=600&fit=crop&auto=format,compress`}
            alt={product.title}
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl">
            🕯️
          </div>
        )}

        {/* Stock badge */}
        {!inStock && (
          <div className="absolute top-3 right-3 bg-charcoal-900/80 text-white text-xs font-semibold px-3 py-1 rounded-full">
            Sold Out
          </div>
        )}

        {/* Category badge */}
        {categoryTitle && (
          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-amber-700 text-xs font-semibold px-3 py-1 rounded-full">
            {categoryTitle}
          </div>
        )}
      </div>

      {/* Details */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <h3 className="text-base sm:text-lg font-semibold text-charcoal-900 group-hover:text-amber-700 transition-colors">
          {product.title}
        </h3>

        {scent && (
          <p className="text-xs text-amber-600/80 mt-1 truncate">{scent}</p>
        )}

        {/* Rating */}
        {averageRating !== undefined && reviewCount !== undefined && reviewCount > 0 && (
          <div className="flex items-center gap-1.5 mt-2">
            <StarRating rating={averageRating} size="sm" />
            <span className="text-xs text-charcoal-700">
              ({reviewCount})
            </span>
          </div>
        )}

        <div className="mt-auto pt-3 flex items-end justify-between">
          <span className="text-lg sm:text-xl font-bold text-charcoal-900">
            ${price}
          </span>
          <span className="text-xs font-medium text-amber-600 group-hover:text-amber-700 transition-colors">
            View Details →
          </span>
        </div>
      </div>
    </Link>
  );
}