import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white border-b border-navy-100 sticky top-0 z-40 backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-lg flex items-center justify-center text-white font-bold">
              F
            </div>
            <span className="text-lg font-bold text-navy-900">
              Finance Ad Network
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-navy-700 hover:text-emerald-600 font-medium">
              Home
            </Link>
            <Link href="/posts" className="text-navy-700 hover:text-emerald-600 font-medium">
              Posts
            </Link>
            <Link href="/categories" className="text-navy-700 hover:text-emerald-600 font-medium">
              Categories
            </Link>
            <Link href="/authors" className="text-navy-700 hover:text-emerald-600 font-medium">
              Authors
            </Link>
          </nav>

          <Link
            href="/posts"
            className="hidden md:inline-block bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            Explore
          </Link>
        </div>
      </div>
    </header>
  );
}