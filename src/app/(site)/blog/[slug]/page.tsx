import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageIntro from '@/components/PageIntro';
import BreadcrumbsJsonLd from '@/components/BreadcrumbsJsonLd';
import JsonLd from '@/components/JsonLd';
import { BLOG_POSTS, getBlogPost } from '@/lib/blog-data.mjs';
import type { BlogPost } from '@/lib/blog-data.mjs';
import { formatDateLong } from '@/lib/formatDate';
import { absoluteUrl, pageMeta, OG_IMAGE_PATH, SITE_NAME } from '@/lib/seo';

// Unknown blog URLs are handled in the page component: getBlogPost() returns
// undefined and notFound() throws a real 404 (no soft-404 empty bodies).

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return pageMeta({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
  });
}

/**
 * Renders paragraph text with internal links written as [label](/path).
 * Only same-site paths become <Link>; anything else stays plain text.
 */
function renderParagraph(text: string, key: string): React.ReactNode {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <p key={key} className="mt-4 text-sm leading-relaxed text-foreground/80 sm:text-base">
      {parts.map((part, index) => {
        const match = part.match(/^\[([^\]]+)\]\((\/[^)]+)\)$/);
        if (match) {
          const [, label, href] = match;
          return (
            <Link
              key={index}
              href={href}
              className="font-semibold text-brass underline decoration-brass/40 underline-offset-2 hover:text-carmine"
            >
              {label}
            </Link>
          );
        }
        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </p>
  );
}

function articleJsonLd(post: BlogPost) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    image: absoluteUrl(OG_IMAGE_PATH),
    author: { '@type': 'Organization', name: SITE_NAME, url: absoluteUrl('/') },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: { '@type': 'ImageObject', url: absoluteUrl('/images/logo.png') },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd data={articleJsonLd(post)} />
      <BreadcrumbsJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />

      <PageIntro
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Blog', href: '/blog' },
          { label: post.title },
        ]}
        eyebrow="Guide"
        title={post.title}
        description={post.description}
      />

      <article className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wide text-carmine">
            Published {formatDateLong(post.date)} · DD Cookers kitchen
          </p>

          <p className="mt-4 text-base leading-relaxed text-foreground/85">
            {post.intro}
          </p>

          {post.sections.map((section) => (
            <section key={section.h2} className="mt-10">
              <h2 className="text-xl font-bold text-foreground sm:text-2xl">
                {section.h2}
              </h2>
              {section.paragraphs.map((paragraph, index) =>
                renderParagraph(paragraph, `${section.h2}-${index}`)
              )}
            </section>
          ))}

          <div className="mt-12 rounded-3xl border border-brass/30 bg-stats-bg/75 p-6 sm:p-8">
            <h2 className="text-lg font-bold text-foreground sm:text-xl">
              Plan your event with DD Cookers
            </h2>
            <ul className="mt-3 space-y-2">
              {post.related.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-semibold text-brass underline decoration-brass/40 underline-offset-2 hover:text-carmine"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-foreground/75">
              Questions? Call or WhatsApp 918508404151 — we reply within 24 hours.
            </p>
          </div>

          <p className="mt-8">
            <Link
              href="/blog"
              className="text-sm font-semibold text-brass hover:text-carmine"
            >
              ← Back to all guides
            </Link>
          </p>
        </div>
      </article>
    </>
  );
}
