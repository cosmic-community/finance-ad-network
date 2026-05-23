// app/authors/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAuthorBySlug, getPostsByAuthor, getMetafieldValue } from '@/lib/cosmic';
import PostCard from '@/components/PostCard';

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const author = await getAuthorBySlug(slug);

  if (!author) {
    notFound();
  }

  const posts = await getPostsByAuthor(author.id);
  const name = getMetafieldValue(author.metadata?.name) || author.title;
  const jobTitle = getMetafieldValue(author.metadata?.job_title);
  const bio = getMetafieldValue(author.metadata?.bio);
  const photo = author.metadata?.profile_photo;

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link href="/authors" className="text-emerald-600 hover:text-emerald-700 font-medium">
            ← All authors
          </Link>
        </div>

        <div className="bg-gradient-to-br from-navy-50 to-emerald-50 rounded-3xl p-8 md:p-12 mb-12">
          <div className="flex flex-col md:flex-row items-start gap-6">
            {photo ? (
              <img
                src={`${photo.imgix_url}?w=320&h=320&fit=crop&auto=format,compress`}
                alt={name}
                width={160}
                height={160}
                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover shadow-lg"
              />
            ) : (
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-navy-200 flex items-center justify-center text-navy-700 font-bold text-5xl shadow-lg">
                {name.charAt(0)}
              </div>
            )}
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold text-navy-900 mb-2">{name}</h1>
              {jobTitle && (
                <p className="text-lg text-emerald-700 font-medium mb-4">{jobTitle}</p>
              )}
              {bio && (
                <div
                  className="prose prose-navy max-w-none text-navy-800"
                  dangerouslySetInnerHTML={{ __html: bio }}
                />
              )}
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-navy-900">
            Posts by {name}
          </h2>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-12 text-navy-700">
            No posts by this author yet.
          </div>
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