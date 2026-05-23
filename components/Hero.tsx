import Link from 'next/link';

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 text-white overflow-hidden relative">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-400 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="inline-block bg-emerald-500/20 text-emerald-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6 border border-emerald-500/30">
            Finance Advertising Network
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            Connect finance brands to{' '}
            <span className="bg-gradient-to-r from-emerald-300 to-emerald-500 bg-clip-text text-transparent">
              ready buyers
            </span>
          </h1>
          <p className="text-lg md:text-xl text-navy-100 mb-8 max-w-2xl">
            We help finance brands reach people who are already interested across loans, insurance, fintech, forex, and investment offers — without wasting budget on low-quality traffic.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/posts"
              className="inline-block bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3.5 rounded-lg font-semibold transition-colors"
            >
              Read Insights
            </Link>
            <Link
              href="/categories"
              className="inline-block bg-white/10 hover:bg-white/20 text-white px-8 py-3.5 rounded-lg font-semibold transition-colors border border-white/20"
            >
              Browse Categories
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}