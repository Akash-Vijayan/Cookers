import React from 'react';
import type { Metadata } from 'next';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import PageIntro from '@/components/PageIntro';
import JsonLd from '@/components/JsonLd';
import BreadcrumbsJsonLd from '@/components/BreadcrumbsJsonLd';
import { BUSINESS, absoluteUrl, pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Contact & Location (Kanyakumari)',
  description:
    'Get in touch with DD Cookers. Address: 6/20, Chukkuparai Therivilai, Yezhusattupathu, Kanyakumari 629702, Tamil Nadu. Call or WhatsApp 918754257970.',
  path: '/contact',
});

const FAQS = [
  {
    question: "How much does catering cost per plate in Tirunelveli?",
    answer:
      "DD Cookers catering starts at ₹350 per plate for a traditional South Indian wedding meal, and goes up to bigger multi-course banquets. The final price depends on guest count, menu, live counters, and service style. Share your event details for an exact quote.",
  },
  {
    question: "How far in advance should I book a caterer for my wedding?",
    answer:
      "We recommend booking 2 to 3 months ahead for wedding catering, as peak season dates fill up fast. For house warmings and corporate events, 2 to 4 weeks is usually enough. Last-minute requests are welcome if we have a free date.",
  },
  {
    question: "Which areas does DD Cookers serve?",
    answer:
      "We serve Tirunelveli, Kovalam, Nagercoil, and surrounding areas across Tamil Nadu from our base in Yezhusattupathu, Kanyakumari. Contact us to confirm coverage for your event venue.",
  },
  {
    question: "Do you provide live cooking counters and banana leaf feasts?",
    answer:
      "Yes. DD Cookers is well-known for live cooking shows, including live snack counters, dessert stations, and traditional Elai Sappadu banana leaf feasts served with uniformed staff and full setup.",
  },
  {
    question: "What are your operating hours?",
    answer:
      "DD Cookers is open Monday to Sunday, 09:00 AM to 10:00 PM. You can call or WhatsApp +91 87542 57970 for a quote during these hours.",
  },
  {
    question: "Do you cater corporate events and house warmings?",
    answer:
      "Yes. Alongside weddings, we cater corporate dinners, birthday parties, house warmings, and private family gatherings with custom menus and full event support.",
  },
];

export default function ContactPage() {
  const faqJsonLd = {
    "@type": "FAQPage",
    "@id": `${absoluteUrl("/contact")}#faq`,
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const contactJsonLd = {
    "@type": "LocalBusiness",
    "@id": `${absoluteUrl("/contact")}#contact`,
    name: BUSINESS.name,
    telephone: BUSINESS.telephone,
    email: BUSINESS.email,
    url: absoluteUrl("/contact"),
    address: { "@type": "PostalAddress", ...BUSINESS.address },
    openingHoursSpecification: BUSINESS.openingHoursSpecification,
  };

  return (
    <div className="bg-background min-h-screen text-foreground pb-16">
      <JsonLd data={[faqJsonLd, contactJsonLd]} />
      <BreadcrumbsJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ]}
      />

      <PageIntro
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact Us' }]}
        eyebrow="Get in touch"
        title={<>Contact <span className="font-serif font-normal italic text-brass">DD Cookers</span></>}
        description="Have a wedding, house warming, or corporate feast coming up? Call or message our team for a personal menu estimate."
      />

      {/* Main Grid */}
      <div className="mx-auto mt-10 grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:mt-12 lg:grid-cols-12 lg:gap-12 lg:px-8">
        
        {/* Left Column: Info Cards */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-card border border-border p-6 rounded-3xl space-y-4 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-xl">
            <div className="flex items-start space-x-4">
              <div className="bg-brass/15 p-3 rounded-2xl text-brass shrink-0">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-bold text-foreground text-base">Office Address</h2>
                <p className="text-xs text-foreground/70 mt-1 leading-relaxed">
                  6/20, Chukkuparai Therivilai,<br />
                  Yezhusattupathu, Kanyakumari-629702,<br />
                  Tamil Nadu
                </p>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border p-6 rounded-3xl space-y-4 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-xl">
            <div className="flex items-start space-x-4">
              <div className="bg-carmine/15 p-3 rounded-2xl text-carmine shrink-0">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-bold text-foreground text-base">Call / WhatsApp</h2>
                <p className="text-xs text-foreground/70 mt-1 leading-relaxed">
                  <a href="tel:+918754257970" className="inline-flex py-2 hover:text-brass transition font-bold text-foreground">
                    +91 87542 57970
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border p-6 rounded-3xl space-y-4 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-xl">
            <div className="flex items-start space-x-4">
              <div className="bg-brass/15 p-3 rounded-2xl text-brass shrink-0">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-bold text-foreground text-base">Email Queries</h2>
                <p className="text-xs text-foreground/70 mt-1 leading-relaxed">
                  <a href="mailto:ddcookers@gmail.com" className="inline-flex py-2 hover:text-brass transition text-foreground font-medium">
                    ddcookers@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border p-6 rounded-3xl space-y-4 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-xl">
            <div className="flex items-start space-x-4">
              <div className="bg-carmine/15 p-3 rounded-2xl text-carmine shrink-0">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-bold text-foreground text-base">Operating Hours</h2>
                <p className="text-xs text-foreground/70 mt-1 leading-relaxed">
                  Monday – Sunday: 09:00 AM – 10:00 PM
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

      </div>

      {/* Frequently Asked Questions — visible content + FAQPage structured data */}
      <section
        aria-labelledby="faq-heading"
        className="mx-auto mt-16 max-w-4xl px-4 sm:px-6 lg:px-8"
      >
        <h2
          id="faq-heading"
          className="text-center font-serif text-3xl font-bold text-foreground sm:text-4xl"
        >
          Frequently asked questions
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-muted-foreground">
          Quick answers about DD Cookers catering, pricing, coverage, and booking.
        </p>

        <div className="mt-10 space-y-4">
          {FAQS.map((faq) => (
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
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

    </div>
  );
}
