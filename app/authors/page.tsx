import Link from 'next/link';
import { getAllAuthors, getMetafieldValue } from '@/lib/cosmic';

export const metadata = {
  title: 'Authors - Finance Ad Network'
};

export default async function AuthorsPage() {
  const authors = await getAllAuthors();

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">Our Authors</h1>
          <p className="text-lg text-navy-700">
            Meet the experts behind our insights
          </p>
        </div>

        {authors.length === 0 ? (
          <div className="text-center py-12 text-navy-700">No authors available yet.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {authors.map((author) => {
              const name = getMetafieldValue(author.metadata?.name) || author.title;
              const jobTitle = getMetafieldValue(author.metadata?.job_title);
              const photo = author.metadata?.profile_photo;

              return (
                <Link
                  key={author.id}
                  href={`/authors/${author.slug}`}
                  className="bg-white rounded-2xl border border-navy-100 p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center gap-4">
                    {photo ? (
                      <img
                        src={`${photo.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
                        alt={name}
                        width={80}
                        height={80}
                        className="w-20 h-20 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-full bg-navy-100 flex items-center justify-center text-navy-700 font-bold text-2xl">
                        {name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <h3 className="text-xl font-bold text-navy-900">{name}</h3>
                      {jobTitle && (
                        <p className="text-sm text-navy-700">{jobTitle}</p>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}