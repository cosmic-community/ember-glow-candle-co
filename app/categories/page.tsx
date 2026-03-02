import { getCategories, getProducts } from '@/lib/cosmic';
import CategoryCard from '@/components/CategoryCard';
import { isCategoryObject } from '@/types';

export const metadata = {
  title: 'Categories | Ember & Glow',
  description: 'Browse our candle categories — scented, novelty, and gift sets.',
};

export default async function CategoriesPage() {
  const [categories, products] = await Promise.all([
    getCategories(),
    getProducts(),
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-charcoal-900">
          Shop by Category
        </h1>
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
    </div>
  );
}