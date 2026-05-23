import Link from 'next/link';
import type { Category } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

export default function CategoryGrid({ categories }: { categories: Category[] }) {
  if (!categories || categories.length === 0) {
    return null;
  }

  const colors = [
    'from-emerald-500 to-emerald-700',
    'from-navy-700 to-navy-900',
    'from-emerald-600 to-navy-700',
    'from-navy-500 to-emerald-600',
    'from-emerald-400 to-emerald-600',
    'from-navy-600 to-navy-800'
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.map((category, idx) => {
        const name = getMetafieldValue(category.metadata?.name) || category.title;
        const description = getMetafieldValue(category.metadata?.description);
        const color = colors[idx % colors.length];

        return (
          <Link
            key={category.id}
            href={`/categories/${category.slug}`}
            className="group relative overflow-hidden rounded-2xl bg-white border border-navy-100 hover:shadow-xl transition-all duration-300"
          >
            <div className={`h-2 bg-gradient-to-r ${color}`}></div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-navy-900 mb-2 group-hover:text-emerald-600 transition-colors">
                {name}
              </h3>
              {description && (
                <p className="text-navy-700 line-clamp-3">{description}</p>
              )}
              <div className="mt-4 text-emerald-600 font-medium text-sm group-hover:translate-x-1 transition-transform inline-block">
                Explore →
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}