// app/posts/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPostBySlug } from '@/lib/cosmic';
import { getMetafieldValue } from '@/lib/cosmic';

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const title = getMetafieldValue(post.metadata?.title) || post.title;
  const excerpt = getMetafieldValue(post.metadata?.excerpt);
  const content = getMetafieldValue(post.metadata?.content);
  const featuredImage = post.metadata?.featured_image;
  const author = post.metadata?.author;
  const category = post.metadata?.category;
  const tagsRaw = post.metadata?.tags;
  const tags: string[] = Array.isArray(tagsRaw)
    ? tagsRaw
    : typeof tagsRaw === 'string' && tagsRaw
    ? tagsRaw.split(',').map((t) => t.trim())
    : [];

  return (
    <article className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link href="/posts" className="text-emerald-600 hover:text-emerald-700 font-medium">
            ← Back to all posts
          </Link>
        </div>

        {category && (
          <Link
            href={`/categories/${category.slug}`}
            className="inline-block bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium mb-4 hover:bg-emerald-100"
          >
            {getMetafieldValue(category.metadata?.name) || category.title}
          </Link>
        )}

        <h1 className="text-4xl md:text-5xl font-bold text-navy-900 mb-6">{title}</h1>

        {excerpt && (
          <p className="text-xl text-navy-700 mb-8 leading-relaxed">{excerpt}</p>
        )}

        {author && (
          <div className="flex items-center gap-3 mb-8 pb-8 border-b border-navy-100">
            {author.metadata?.profile_photo && (
              <img
                src={`${author.metadata.profile_photo.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
                alt={getMetafieldValue(author.metadata?.name) || author.title}
                width={48}
                height={48}
                className="w-12 h-12 rounded-full object-cover"
              />
            )}
            <div>
              <Link
                href={`/authors/${author.slug}`}
                className="font-semibold text-navy-900 hover:text-emerald-600"
              >
                {getMetafieldValue(author.metadata?.name) || author.title}
              </Link>
              {author.metadata?.job_title && (
                <p className="text-sm text-navy-700">
                  {getMetafieldValue(author.metadata.job_title)}
                </p>
              )}
            </div>
          </div>
        )}

        {featuredImage && (
          <img
            src={`${featuredImage.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
            alt={title}
            width={800}
            height={450}
            className="w-full h-auto rounded-2xl mb-12 shadow-lg"
          />
        )}

        {content && (
          <div
            className="prose prose-lg prose-navy max-w-none"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        )}

        {tags.length > 0 && (
          <div className="mt-12 pt-8 border-t border-navy-100">
            <h3 className="text-sm font-semibold text-navy-900 uppercase tracking-wider mb-3">
              Tags
            </h3>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="bg-navy-50 text-navy-700 px-3 py-1 rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}