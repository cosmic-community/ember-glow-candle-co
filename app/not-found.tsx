import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        <p className="text-6xl mb-4">🕯️</p>
        <h1 className="text-3xl font-bold text-charcoal-900 mb-2">
          Page Not Found
        </h1>
        <p className="text-charcoal-700 mb-6">
          Looks like this candle has burned out. Let&apos;s find you a new one.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-primary">
            Go Home
          </Link>
          <Link href="/products" className="btn-secondary">
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
}