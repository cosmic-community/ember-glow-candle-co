import Link from 'next/link';
import type { Review, Product } from '@/types';
import { getRatingNumber } from '@/types';
import StarRating from '@/components/StarRating';

interface ReviewCardProps {
  review: Review;
  showProduct?: boolean;
}

export default function ReviewCard({
  review,
  showProduct = true,
}: ReviewCardProps) {
  const ratingNum = getRatingNumber(review.metadata?.rating);
  const product = review.metadata?.product;
  const hasProduct =
    product && typeof product === 'object' && 'slug' in product;

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-amber-50 shadow-sm">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="font-semibold text-charcoal-900">
            {review.metadata?.reviewer_name || 'Anonymous'}
          </p>
          {showProduct && hasProduct && (
            <Link
              href={`/products/${(product as Product).slug}`}
              className="text-sm text-amber-600 hover:text-amber-700 transition-colors"
            >
              {(product as Product).title}
            </Link>
          )}
        </div>
        <StarRating rating={ratingNum} size="sm" />
      </div>

      {/* Comment */}
      <p className="text-charcoal-700 text-sm leading-relaxed">
        {review.metadata?.comment || ''}
      </p>
    </div>
  );
}