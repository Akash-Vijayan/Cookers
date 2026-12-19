import React from 'react';

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  /** Questions shown on the page — keep in sync with any FAQPage JSON-LD. */
  faqs: FaqItem[];
  heading?: string;
  intro?: string;
  /** Unique id for aria-labelledby. */
  id?: string;
}

/**
 * Visible FAQ block (collapsible <details> list). Only the questions passed
 * here may be marked up with FAQPage structured data — Google requires the
 * schema to match what a user can see on the page.
 */
export default function FaqSection({
  faqs,
  heading = 'Frequently asked questions',
  intro,
  id = 'faq-heading',
}: FaqSectionProps) {
  return (
    <section aria-labelledby={id} className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <h2
        id={id}
        className="text-center font-serif text-3xl font-bold text-foreground sm:text-4xl"
      >
        {heading}
      </h2>
      {intro && (
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-muted-foreground">
          {intro}
        </p>
      )}

      <div className="mt-8 space-y-4">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-2xl border border-border bg-card p-5 transition-colors duration-200 hover:border-brass/40 open:shadow-md [&_summary::-webkit-details-marker]:hidden"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-foreground marker:hidden">
              {faq.question}
              <span
                aria-hidden="true"
                className="shrink-0 text-brass transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
