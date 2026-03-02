import Link from 'next/link';
import type { Category } from '@/types';

interface CategoryCardProps {
  category: Category;
  productCount?: number;
}

export default function CategoryCard({
  category,
  productCount,
}: CategoryCardProps) {
  const imageUrl = category.metadata?.image?.imgix_url;

  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group relative rounded-2xl overflow-hidden aspect-[4/3] shadow-sm hover:shadow-lg transition-all duration-300"
    >
      {/* Background Image */}
      {imageUrl ? (
        <img
          src={`${imageUrl}?w=800&h=600&fit=crop&auto=format,compress`}
          alt={category.metadata?.name || category.title}
          width={400}
          height={300}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-amber-200 to-amber-400" />
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-charcoal-900/30 to-transparent" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
        <h3 className="text-white text-lg sm:text-xl font-bold mb-1">
          {category.metadata?.name || category.title}
        </h3>
        {category.metadata?.description && (
          <p className="text-cream-200 text-sm line-clamp-2">
            {category.metadata.description}
          </p>
        )}
        {productCount !== undefined && (
          <p className="text-amber-300 text-xs font-medium mt-2">
            {productCount} {productCount === 1 ? 'product' : 'products'}
          </p>
        )}
      </div>
    </Link>
  );
}