import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[65dvh] flex-col items-center justify-center bg-cream px-4 text-center">
      <p className="font-marathi text-2xl text-maroon">
        || श्री सद् गुरु बाळूमामा प्रसन्न ||
      </p>
      <h1 className="mt-3 font-display text-5xl text-ink">Page Not Found</h1>
      <p className="mt-2 max-w-md text-sm text-ink-muted">
        The fragrance or page you are looking for has moved. Explore our complete collection from Gajargaon, Ajara, Kolhapur.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex min-h-[44px] items-center rounded-full bg-maroon px-7 py-3 text-sm font-semibold text-cream transition-colors hover:bg-maroon-deep"
      >
        Return to Homepage
      </Link>
    </div>
  );
}
