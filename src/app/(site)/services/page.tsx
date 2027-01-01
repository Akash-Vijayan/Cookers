import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { ChevronRight, CheckCircle2 } from 'lucide-react';
import InquireServiceButton from '@/components/InquireServiceButton';
import PageIntro from '@/components/PageIntro';
import BreadcrumbsJsonLd from '@/components/BreadcrumbsJsonLd';
import FaqSection from '@/components/FaqSection';
import AreasWeServe from '@/components/AreasWeServe';
import JsonLd from '@/components/JsonLd';
import { absoluteUrl, pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Catering & Cooking Services in Kanyakumari',
  description:
    'Explore DD Cookers services: traditional cooking, complete catering, and live food stalls for 50 to 1000+ guests in Kanyakumari. Request a booking.',
  path: '/services',
});

// Visible FAQ below — FAQPage JSON-LD is generated from this same array
// so the schema and the page can never drift apart.
const SERVICE_FAQS = [
  {
    question: 'What catering services does DD Cookers offer?',
    answer:
      'We offer three services: traditional bulk cooking, complete event catering with servers and buffet setup, and live food stalls for weddings and parties.',
  },
  {
    question: 'How much does catering cost per plate in Kanyakumari?',
    answer:
      'Catering starts at ₹350 per plate for a traditional South Indian meal. Our Silver, Gold, and Platinum packages cost ₹499, ₹999, and ₹1799 per plate. Share your event details for an exact price.',
  },
  {
    question: 'Which areas does DD Cookers serve?',
    answer:
      'We serve all of Kanyakumari district, including Nagercoil and Kovalam, from our base in Yezhusattupathu, Kanyakumari. Contact us to confirm coverage for your event venue.',
  },
  {
    question: 'How do I make a booking?',
    answer:
      'Call or WhatsApp 918508404151, or use our online booking form to send your event details. Our team calls you within 24 hours to confirm your booking.',
  },
];

export default function ServicesPage() {
  const services = [
    {
      title: "Cooking",
      subtitle: "Traditional Taste, Freshly Prepared",
      slug: "cooking",
      img: "/images/services/cooking.jpg",
      description: "Freshly prepared meals crafted with quality ingredients, authentic recipes, and attention to every detail.",
      highlights: [
        "Traditional & Authentic Cooking",
        "Fresh Quality Ingredients",
        "Bulk Food Preparation",
      ]
    },
    {
      title: "Catering",
      subtitle: "Complete Catering for Every Occasion",
      slug: "catering",
      img: "/images/services/catering.jpg",
      description: "From intimate gatherings to grand celebrations, we deliver delicious food and seamless catering services.",
      highlights: [
        "Wedding & Event Catering",
        "Elegant Buffet Arrangements",
        "Professional Serving Team",
      ]
    },
    {
      title: "Stall",
      subtitle: "Live Food Stations & Special Treats",
      slug: "stall",
      img: "/images/services/stall.jpg",
      description: "Make every celebration memorable with exciting live food counters, freshly prepared snacks, and delightful treats.",
      highlights: [
        "Popcorn & Cotton Candy Counters",
        "Live Cooking & Snack Stations",
        "Ice Cream & Dessert Counters",
      ]
    }
  ];

  return (
    <div className="bg-background min-h-screen text-foreground">
      <BreadcrumbsJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ]}
      />
      <JsonLd
        data={{
          '@type': 'FAQPage',
          '@id': `${absoluteUrl('/services')}#faq`,
          mainEntity: SERVICE_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        }}
      />
      
      <PageIntro
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
        eyebrow="What we offer"
        title={<>Catering <span className="font-serif font-normal italic text-brass">services in Kanyakumari</span></>}
        description="Pro cooking, complete catering, and live food stalls for groups of 50 to 1000+ guests in Kanyakumari."
      />

      {/* Services List Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((svc, idx) => (
            <div
              key={svc.slug}
              className="group bg-card border border-border hover:border-brass/40 rounded-3xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-60 w-full overflow-hidden bg-card">
                  <Image
                    src={svc.img}
                    alt={`${svc.title} service by DD Cookers in Kanyakumari`}
                    fill
                    /* Trailing 33vw is never reached by browsers (the px clause
                     above is unconditional); it keeps small widths in the
                     srcset that Next generates from this sizes string. */
                  sizes="(max-width: 767px) 100vw, 384px, 33vw"
                    /* First card is the LCP candidate — keep it eager and
                       high-priority; the rest stay lazy. */
                    {...(idx === 0
                      ? { preload: true, fetchPriority: 'high' as const }
                      : { loading: 'lazy' as const })}
                    className={`object-cover group-hover:scale-105 transition duration-500 ${
                      svc.slug === 'cooking'
                        ? 'object-[50%_25%]'
                        : svc.slug === 'catering'
                          ? 'object-[50%_15%]'
                          : 'object-[50%_30%]'
                    }`}
                  />
                  <span className="absolute top-4 right-4 bg-carmine text-bone text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full border border-carmine/20 shadow-md">
                    Catering
                  </span>
                </div>
                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <h2 className="font-extrabold text-xl text-brass group-hover:text-brass transition-colors">
                      {svc.title}
                    </h2>
                    <p className="text-sm font-bold text-foreground">
                      {svc.subtitle}
                    </p>
                  </div>
                  <p className="text-xs text-foreground/70 leading-relaxed">
                    {svc.description}
                  </p>
                  <ul className="space-y-2 text-xs font-semibold text-foreground/80 pl-2 border-l border-brass/40">
                    {svc.highlights.map((h, i) => (
                      <li key={i} className="flex items-center space-x-1.5">
                        <CheckCircle2 className="h-4.5 w-4.5 text-brass shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-6 border-t border-border bg-card/70 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InquireServiceButton />
                <Link
                  href={`/services/${svc.slug}`}
                  className="py-2.5 rounded-xl bg-carmine hover:bg-carmine/90 text-bone text-xs font-bold text-center transition flex items-center justify-center space-x-1"
                >
                  <span>Learn More<span className="sr-only"> about {svc.title}</span></span>
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial content: inclusions, process, areas, FAQ */}
      <section className="space-y-12 pb-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-card border border-border rounded-3xl p-8 space-y-4">
            <h2 className="text-2xl font-bold font-serif text-foreground">
              What&apos;s included with every event
            </h2>
            <p className="text-sm leading-relaxed text-foreground/75">
              Every DD Cookers booking includes fresh ingredients bought the morning of your
              event, trained uniformed servers, buffet counters with crockery, hot-food
              transport, and full cleaning after the meal. You can see the full food list on
              our <Link href="/menu" className="font-semibold text-brass hover:text-carmine transition">catering menu</Link>, or
              compare our <Link href="/packages" className="font-semibold text-brass hover:text-carmine transition">per-plate packages</Link> before you book.
            </p>
          </div>
          <div className="bg-card border border-border rounded-3xl p-8 space-y-4">
            <h2 className="text-2xl font-bold font-serif text-foreground">
              How we serve your event
            </h2>
            <p className="text-sm leading-relaxed text-foreground/75">
              Tell us your date, guest count, and venue. Our team suggests a menu and sends the
              full price. Once you confirm, we taste-test the menu, cook fresh on the day, set
              up your counters, serve your guests, and clean up everything after the meal.{' '}
              <Link href="/booking" className="font-semibold text-brass hover:text-carmine transition">Start your booking online</Link> in a few simple steps.
            </p>
          </div>
        </div>

        <AreasWeServe />

        <FaqSection
          faqs={SERVICE_FAQS}
          heading="Service questions"
          intro="Quick answers about DD Cookers services, prices, and coverage."
          id="services-faq-heading"
        />
      </section>

      {/* CTA section */}
      <section className="pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-card border border-border text-foreground rounded-3xl p-8 md:p-12 text-center shadow-lg relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="bg-carmine/10 text-carmine border border-carmine/20 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Custom Event Planning
            </span>
            <h3 className="text-3xl font-extrabold tracking-tight text-foreground">Need a custom menu card design?</h3>
            <p className="text-foreground/75 text-sm leading-relaxed">
              If our standard layouts do not match your event plan, our chef team can make custom plating ideas, ingredient lists, and server plans just for you.
            </p>
            <div className="pt-4">
              <InquireServiceButton
                label="Ask For Custom Plan"
                className="px-6 py-3 bg-carmine hover:bg-carmine/90 text-bone font-bold rounded-xl shadow-md transition cursor-pointer"
              />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
