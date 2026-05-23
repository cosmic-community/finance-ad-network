import { getAllCategories } from '@/lib/cosmic';
import CategoryGrid from '@/components/CategoryGrid';

export const metadata = {
  title: 'Categories - Finance Ad Network'
};

export default async function CategoriesPage() {
  const categories = await getAllCategories();

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">Categories</h1>
          <p className="text-lg text-navy-700">Browse content by finance vertical</p>
        </div>

        {categories.length === 0 ? (
          <div className="text-center py-12 text-navy-700">No categories available yet.</div>
        ) : (
          <CategoryGrid categories={categories} />
        )}
      </div>
    </div>
  );
}