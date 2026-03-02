import { getReviews } from '@/lib/cosmic';
import ReviewCard from '@/components/ReviewCard';
import { getRatingNumber } from '@/types';

export const metadata = {
  title: 'Customer Reviews | Ember & Glow',
  description: 'Read real reviews from our candle-loving customers.',
};

export default async function ReviewsPage() {
  const reviews = await getReviews();

  const avgRating =
    reviews.length > 0
      ? reviews.reduce(
          (sum, r) => sum + getRatingNumber(r.metadata?.rating),
          0
        ) / reviews.length
      : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-charcoal-900">
          Customer Reviews
        </h1>
        <p className="text-charcoal-700 mt-2">
          Real feedback from candle lovers
        </p>

        {reviews.length > 0 && (
          <div className="mt-4 flex items-center gap-3 bg-amber-50 rounded-xl px-5 py-3 inline-flex">
            <span className="text-3xl font-bold text-amber-600">
              {avgRating.toFixed(1)}
            </span>
            <div>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }, (_, i) => (
                  <svg
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.round(avgRating)
                        ? 'text-amber-400'
                        : 'text-gray-200'
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z"
                      clipRule="evenodd"
                    />
                  </svg>
                ))}
              </div>
              <p className="text-xs text-charcoal-700 mt-0.5">
                Based on {reviews.length}{' '}
                {reviews.length === 1 ? 'review' : 'reviews'}
              </p>
            </div>
          </div>
        )}
      </div>

      {reviews.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-5xl mb-4">⭐</p>
          <p className="text-charcoal-700 text-lg">No reviews yet.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      )}
    </div>
  );
}