import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-amber-100 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl sm:text-3xl">🕯️</span>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-charcoal-900 group-hover:text-amber-700 transition-colors">
                Ember & Glow
              </h1>
              <p className="text-[10px] sm:text-xs text-amber-600 font-medium tracking-widest uppercase -mt-0.5">
                Candle Co.
              </p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-1 sm:gap-6">
            <Link
              href="/"
              className="text-sm font-medium text-charcoal-700 hover:text-amber-600 transition-colors px-2 py-1"
            >
              Home
            </Link>
            <Link
              href="/products"
              className="text-sm font-medium text-charcoal-700 hover:text-amber-600 transition-colors px-2 py-1"
            >
              Shop
            </Link>
            <Link
              href="/categories"
              className="text-sm font-medium text-charcoal-700 hover:text-amber-600 transition-colors px-2 py-1"
            >
              Categories
            </Link>
            <Link
              href="/reviews"
              className="text-sm font-medium text-charcoal-700 hover:text-amber-600 transition-colors px-2 py-1"
            >
              Reviews
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}