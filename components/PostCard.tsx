import Link from 'next/link';
import type { Post } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

export default function PostCard({ post }: { post: Post }) {
  const title = getMetafieldValue(post.metadata?.title) || post.title;
  const excerpt = getMetafieldValue(post.metadata?.excerpt);
  const featuredImage = post.metadata?.featured_image;
  const category = post.metadata?.category;
  const author = post.metadata?.author;

  return (
    <Link
      href={`/posts/${post.slug}`}
      className="group bg-white rounded-2xl border border-navy-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col"
    >
      {featuredImage ? (
        <div className="aspect-[16/10] overflow-hidden bg-navy-50">
          <img
            src={`${featuredImage.imgix_url}?w=800&h=500&fit=crop&auto=format,compress`}
            alt={title}
            width={400}
            height={250}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      ) : (
        <div className="aspect-[16/10] bg-gradient-to-br from-navy-100 to-emerald-50 flex items-center justify-center">
          <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold">
            {title.charAt(0)}
          </div>
        </div>
      )}

      <div className="p-6 flex-1 flex flex-col">
        {category && (
          <div className="mb-3">
            <span className="inline-block bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full text-xs font-medium">
              {getMetafieldValue(category.metadata?.name) || category.title}
            </span>
          </div>
        )}

        <h3 className="text-xl font-bold text-navy-900 mb-2 group-hover:text-emerald-600 transition-colors line-clamp-2">
          {title}
        </h3>

        {excerpt && (
          <p className="text-navy-700 line-clamp-3 mb-4 flex-1">{excerpt}</p>
        )}

        {author && (
          <div className="flex items-center gap-2 pt-4 border-t border-navy-100">
            {author.metadata?.profile_photo && (
              <img
                src={`${author.metadata.profile_photo.imgix_url}?w=64&h=64&fit=crop&auto=format,compress`}
                alt={getMetafieldValue(author.metadata?.name) || author.title}
                width={32}
                height={32}
                className="w-8 h-8 rounded-full object-cover"
              />
            )}
            <span className="text-sm text-navy-700 font-medium">
              {getMetafieldValue(author.metadata?.name) || author.title}
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}