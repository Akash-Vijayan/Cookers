import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { Check, Calendar } from 'lucide-react';
import InquireServiceButton from '@/components/InquireServiceButton';
import ServiceJsonLd from '@/components/ServiceJsonLd';
import FaqSection from '@/components/FaqSection';
import AreasWeServe from '@/components/AreasWeServe';
import JsonLd from '@/components/JsonLd';
import { absoluteUrl, pageMeta } from '@/lib/seo';

const FAQS = [
  {
    question: 'What is included in complete catering service?',
    answer:
      'Buffet setup with decorations, uniformed servers, quality crockery and cutlery, banana leaf spreads on request, hot-food transport, and full cleaning after the event.',
  },
  {
    question: 'How much does wedding catering cost per plate in Kanyakumari?',
    answer:
      'Traditional catering starts at ₹350 per plate, and our Silver, Gold, and Platinum packages cost ₹499, ₹999, and ₹1799 per plate. The final price depends on your menu and guest count.',
  },
  {
    question: 'How far ahead should I book wedding catering?',
    answer:
      'Two to three months ahead is best for wedding dates, since peak season fills fast. For house warmings and company events, two to four weeks is usually enough.',
  },
];

export const metadata: Metadata = pageMeta({
  title: 'Wedding & Marriage Catering in Kanyakumari',
  description:
    'Wedding and event catering in Kanyakumari: banana leaf spreads, floral buffets, uniformed servers, fine crockery, and full cleaning. Request a booking.',
  path: '/services/catering',
});

export default function CateringServicePage() {
  const features = [
    "Beautiful buffet setups with custom decorations and styling",
    "Trained, uniformed server teams and event staff",
    "Quality ceramic plates, polished cutlery, and serving warmers",
    "Multi-cuisine wedding banquets and lunch setups",
    "Complete post-event waste cleaning and hygiene standards",
    "Menu customizations made to fit your group's diet needs"
  ];

  return (
    <div className="bg-background min-h-screen text-foreground pt-28 lg:pt-36 pb-16">
      <ServiceJsonLd
        name="Catering Services"
        description="Complete event catering in Kanyakumari — buffet setups, uniformed servers, fine crockery, banana leaf spreads, and full cleanup."
        slug="/services/catering"
      />
      {/* Visible FAQ below is mirrored here — Google requires schema to match the page */}
      <JsonLd
        data={{
          '@type': 'FAQPage',
          '@id': `${absoluteUrl('/services/catering')}#faq`,
          mainEntity: FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        }}
      />
      <div className="max-w-4xl mx-auto px-4 space-y-12">
        
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-extrabold text-foreground/70 mb-8">
          <Link href="/" className="inline-flex py-2 hover:text-brass transition">Home</Link>
          <span className="text-brass/30">&bull;</span>
          <Link href="/services" className="inline-flex py-2 hover:text-brass transition">Services</Link>
          <span className="text-brass/30">&bull;</span>
          <span className="text-brass">Catering</span>
        </div>

        {/* Header Title */}
        <div className="space-y-4 text-center lg:text-left">
          <span className="text-brass-ink text-xs uppercase font-extrabold tracking-widest bg-brass/10 border border-brass/20 px-3 py-1 rounded-full">
            Our Services
          </span>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground leading-none pt-2">
            Complete wedding &amp; marriage <span className="font-serif italic text-brass">catering in Kanyakumari</span>
          </h1>
          <p className="text-foreground/80 text-sm md:text-base leading-relaxed max-w-2xl">
            Top-quality care and professional serving for weddings, marriages, and events.
            We take care of food layout, crockery, and cleanups for your celebrations.
          </p>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-video rounded-3xl overflow-hidden shadow-lg border border-border bg-card">
          <Image
            src="/images/services/catering.jpg"
            alt="DD Cookers uniformed catering staff serving guests at buffet tables"
            fill
            sizes="(max-width: 1024px) 100vw, 900px"
            preload
            fetchPriority="high"
            className="object-cover object-[50%_15%]"
          />
        </div>

        {/* Inclusions Split */}
        <div className="bg-card border border-border rounded-3xl p-8 space-y-6">
          <h2 className="font-bold text-xl text-foreground">What You Get With Complete Catering Service:</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((item, idx) => (
              <div key={idx} className="flex items-start space-x-3 text-xs font-semibold text-foreground/90">
                <div className="bg-brass/15 p-1 rounded text-brass shrink-0 mt-0.5">
                  <Check className="h-4 w-4" />
                </div>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action CTAs */}
        <div className="bg-gradient-to-r from-[#B32E33] to-[#6E151A] text-bone rounded-3xl p-8 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-bold text-lg">Planning a Grand Celebration?</h3>
            <p className="text-sm text-bone/90">Get pricing made for your guest count and menu choices.</p>
          </div>
          <div className="flex items-center space-x-3 shrink-0">
            <InquireServiceButton
              label="Request Booking"
              className="px-6 py-3 bg-bone text-cacao font-bold text-xs rounded-xl shadow hover:bg-white transition cursor-pointer"
            />
            <Link
              href="/booking"
              className="px-6 py-3 bg-black/30 hover:bg-black/40 text-bone font-bold text-xs rounded-xl transition border border-white/20 flex items-center space-x-1.5"
            >
              <Calendar className="h-4 w-4 text-brass" />
              <span>Book Online</span>
            </Link>
          </div>
        </div>

        {/* How we serve your event */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-foreground">
            How we serve your event
          </h2>
          <p className="text-sm leading-relaxed text-foreground/75">
            Share your date, venue, and guest count. Our team suggests a menu and sends the full
            price. On the day, we reach the venue early, set up the buffet, serve your guests
            with uniformed staff, and clear everything after the meal. Browse the full food
            list on our <Link href="/menu" className="font-semibold text-brass hover:text-carmine transition">catering menu</Link> or
            compare <Link href="/packages" className="font-semibold text-brass hover:text-carmine transition">per-plate catering packages</Link> before you decide.
            Planning a traditional leaf meal? Our guide to{' '}
            <Link href="/blog/banana-leaf-wedding-meal-what-to-expect" className="font-semibold text-brass hover:text-carmine transition">banana leaf wedding meals</Link>{' '}
            explains how the service works.
          </p>
        </div>

        <AreasWeServe />

        <FaqSection
          faqs={FAQS}
          heading="Catering questions"
          intro="Answers about catering prices, inclusions, and booking."
          id="catering-faq-heading"
        />

      </div>
    </div>
  );
}
