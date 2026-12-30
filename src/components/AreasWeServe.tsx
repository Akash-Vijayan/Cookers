import React from 'react';
import Link from 'next/link';

/**
 * Visible "Areas we serve" section. The city list must stay in sync with
 * BUSINESS.areaServed in src/lib/seo.ts.
 */
export default function AreasWeServe() {
  return (
    <section aria-labelledby="areas-heading">
      <h2
        id="areas-heading"
        className="font-serif text-2xl font-bold text-foreground sm:text-3xl"
      >
        Areas we serve
      </h2>
      <p className="mt-4 text-sm leading-relaxed text-foreground/75">
        We serve <strong className="font-semibold text-foreground/90">Kanyakumari</strong>{' '}
        district, including{' '}
        <strong className="font-semibold text-foreground/90">Nagercoil</strong>,{' '}
        <strong className="font-semibold text-foreground/90">Marthandam</strong>,{' '}
        <strong className="font-semibold text-foreground/90">Thuckalay</strong>,{' '}
        <strong className="font-semibold text-foreground/90">Colachel</strong> and{' '}
        <strong className="font-semibold text-foreground/90">Kovalam</strong>, plus nearby
        places across Tamil Nadu. Our kitchen is based in Chukkuparai Therivilai, Yezhusattupathu,
        Kanyakumari, and we travel
        to your venue with hot-food carriers and full setup.{' '}
        <Link href="/contact" className="font-semibold text-brass hover:text-carmine transition">
          Contact our team
        </Link>{' '}
        to confirm coverage for your event venue.
      </p>
    </section>
  );
}
