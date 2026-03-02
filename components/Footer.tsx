import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 text-cream-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🕯️</span>
              <span className="text-xl font-bold text-white">Ember & Glow</span>
            </div>
            <p className="text-cream-300 text-sm leading-relaxed">
              Hand-poured candles crafted with love. Warm your space, calm your
              mind, and elevate every moment.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Shop
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/products"
                  className="text-cream-300 hover:text-amber-400 text-sm transition-colors"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/categories/scented-candles"
                  className="text-cream-300 hover:text-amber-400 text-sm transition-colors"
                >
                  Scented Candles
                </Link>
              </li>
              <li>
                <Link
                  href="/categories/novelty-candles"
                  className="text-cream-300 hover:text-amber-400 text-sm transition-colors"
                >
                  Novelty Candles
                </Link>
              </li>
              <li>
                <Link
                  href="/categories/gift-sets"
                  className="text-cream-300 hover:text-amber-400 text-sm transition-colors"
                >
                  Gift Sets
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Company
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/reviews"
                  className="text-cream-300 hover:text-amber-400 text-sm transition-colors"
                >
                  Customer Reviews
                </Link>
              </li>
              <li>
                <Link
                  href="/categories"
                  className="text-cream-300 hover:text-amber-400 text-sm transition-colors"
                >
                  Categories
                </Link>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Crafted With Care
            </h3>
            <p className="text-cream-300 text-sm leading-relaxed">
              Every candle is hand-poured using premium soy wax and essential oil
              blends. Enjoy long-lasting fragrance and clean, even burns.
            </p>
          </div>
        </div>

        <div className="border-t border-charcoal-700 mt-10 pt-6 text-center">
          <p className="text-cream-300 text-sm">
            © {new Date().getFullYear()} Ember & Glow Candle Co. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}