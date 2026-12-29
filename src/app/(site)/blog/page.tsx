import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ChevronRight } from 'lucide-react';
import PageIntro from '@/components/PageIntro';
import BreadcrumbsJsonLd from '@/components/BreadcrumbsJsonLd';
import { BLOG_POSTS } from '@/lib/blog-data.mjs';
import { formatDateLong } from '@/lib/formatDate';
import { pageMeta } from '@/lib/seo';

const BLOG_TITLE = 'Catering Tips & Wedding Guides';

export const metadata: Metadata = {
  ...pageMeta({
    title: BLOG_TITLE,
    description:
      'Plain, useful guides from DD Cookers: wedding menu ideas, banana leaf meals, live food counters, and catering tips for Kanyakumari events.',
    path: '/blog',
  }),
};

export default function BlogIndexPage() {
  return (
    <>
      <BreadcrumbsJsonLd
        items={[{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }]}
      />

      <PageIntro
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Blog' }]}
        eyebrow="Guides & tips"
        title={
          <>
            Catering <span className="font-serif font-normal italic text-brass">tips & guides</span>
          </>
        }
        description="Plain advice on wedding menus, live counters, and catering planning from the DD Cookers kitchen."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
          <ul className="space-y-8">
            {BLOG_POSTS.map((post) => (
              <li
                key={post.slug}
                className="rounded-3xl border border-border bg-card p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-lg"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-carmine">
                  {formatDateLong(post.date)}
                </p>
                <h2 className="mt-2 text-2xl font-bold leading-snug text-foreground sm:text-3xl">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-brass transition-colors"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-foreground/75">
                  {post.description}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brass hover:text-carmine"
                >
                  Read the guide
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-12 rounded-3xl border border-brass/30 bg-stats-bg/75 p-6 text-center sm:p-8">
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              Ready to plan your event?
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-foreground/75">
              See our menus and prices, or send your date and guest count — we reply on
              WhatsApp at 918508404151.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link
                href="/menu"
                className="rounded-full bg-brass px-6 py-2.5 text-sm font-semibold text-background transition hover:bg-carmine hover:text-white"
              >
                View menu & prices
              </Link>
              <Link
                href="/booking"
                className="rounded-full border border-brass px-6 py-2.5 text-sm font-semibold text-brass transition hover:bg-brass hover:text-background"
              >
                Book your event
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
