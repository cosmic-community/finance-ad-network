import Link from 'next/link';
import { getAllPosts, getAllCategories } from '@/lib/cosmic';
import PostCard from '@/components/PostCard';
import Hero from '@/components/Hero';
import CategoryGrid from '@/components/CategoryGrid';

export default async function HomePage() {
  const [posts, categories] = await Promise.all([
    getAllPosts(),
    getAllCategories()
  ]);

  const featuredPosts = posts.slice(0, 6);

  return (
    <div>
      <Hero />

      {categories.length > 0 && (
        <section className="py-16 bg-navy-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-3">
                Explore Categories
              </h2>
              <p className="text-navy-700 max-w-2xl mx-auto">
                Browse insights organized by finance vertical
              </p>
            </div>
            <CategoryGrid categories={categories} />
          </div>
        </section>
      )}

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-3">
                Latest Insights
              </h2>
              <p className="text-navy-700">
                Strategy, trends, and best practices for finance advertisers
              </p>
            </div>
            <Link href="/posts" className="hidden md:inline-block text-emerald-600 hover:text-emerald-700 font-medium">
              View all →
            </Link>
          </div>

          {featuredPosts.length === 0 ? (
            <div className="text-center py-12 text-navy-700">
              No posts available yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}