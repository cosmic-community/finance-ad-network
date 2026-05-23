import { getAllPosts } from '@/lib/cosmic';
import PostCard from '@/components/PostCard';

export const metadata = {
  title: 'All Posts - Finance Ad Network'
};

export default async function PostsPage() {
  const posts = await getAllPosts();

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">All Posts</h1>
          <p className="text-lg text-navy-700">
            Browse our complete library of finance advertising insights
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-12 text-navy-700">No posts available yet.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}