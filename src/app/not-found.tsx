import Link from 'next/link';

// Branded 404. Next.js serves this with a real 404 status and injects a
// noindex meta tag automatically.
export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-24 text-center">
      <p className="text-xs font-bold uppercase tracking-widest text-brass">Error 404</p>
      <h1 className="mt-4 max-w-[16ch] text-balance font-serif text-4xl font-normal leading-tight text-foreground sm:text-5xl">
        This page is not on the <span className="italic text-brass">menu</span>
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-foreground/70">
        The page you asked for does not exist. Head back home, or jump straight to the food,
        packages, services, and booking.
      </p>

      <Link
        href="/"
        className="mt-8 inline-flex items-center rounded-xl bg-carmine px-6 py-3 text-sm font-bold text-bone shadow-md transition hover:bg-carmine/90"
      >
        Back to home
      </Link>

      <nav aria-label="Popular pages" className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {[
          { href: '/menu', label: 'Catering menu' },
          { href: '/packages', label: 'Packages' },
          { href: '/services', label: 'Services' },
          { href: '/booking', label: 'Book online' },
        ].map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-xl border border-border bg-card px-5 py-2.5 text-xs font-bold text-foreground/80 transition hover:border-brass/50 hover:text-brass"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
