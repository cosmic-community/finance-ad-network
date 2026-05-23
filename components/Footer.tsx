import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-navy-100 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-lg flex items-center justify-center text-white font-bold">
                F
              </div>
              <span className="text-lg font-bold text-white">Finance Ad Network</span>
            </div>
            <p className="text-navy-100 max-w-md">
              Connecting finance brands to engaged audiences across loans, insurance, fintech, forex, and investment offers.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Explore</h3>
            <ul className="space-y-2">
              <li><Link href="/posts" className="hover:text-emerald-400">Posts</Link></li>
              <li><Link href="/categories" className="hover:text-emerald-400">Categories</Link></li>
              <li><Link href="/authors" className="hover:text-emerald-400">Authors</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Verticals</h3>
            <ul className="space-y-2 text-navy-100">
              <li>Loans</li>
              <li>Insurance</li>
              <li>Fintech</li>
              <li>Forex & Investment</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-navy-700 mt-12 pt-8 text-sm text-navy-100">
          © {new Date().getFullYear()} Finance Ad Network. All rights reserved.
        </div>
      </div>
    </footer>
  );
}