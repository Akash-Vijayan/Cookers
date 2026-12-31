import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { Check, Phone } from 'lucide-react';
import InquireServiceButton from '@/components/InquireServiceButton';
import ServiceJsonLd from '@/components/ServiceJsonLd';
import FaqSection from '@/components/FaqSection';
import AreasWeServe from '@/components/AreasWeServe';
import JsonLd from '@/components/JsonLd';
import { absoluteUrl, pageMeta } from '@/lib/seo';

const FAQS = [
  {
    question: 'Which live counters do you set up?',
    answer:
      'Hot dosa grills, pani puri and chaat counters, live barbecue, popcorn, cotton candy, filter coffee, and custom dessert bars.',
  },
  {
    question: 'How much does a live food stall cost?',
    answer:
      'Stall prices depend on the counters you pick and your guest count. Live counters are included in our Gold and Platinum packages. Call or WhatsApp 918508404151 to request a booking.',
  },
  {
    question: 'Do stalls work for small parties too?',
    answer:
      'Yes. We set up stalls for small birthday parties and grand wedding receptions alike. We plan the counter mix around your space and budget.',
  },
];

export const metadata: Metadata = pageMeta({
  title: 'Live Food Stalls & Counters in Kanyakumari',
  description:
    'Live food stalls and cooking counters in Kanyakumari: dosa, chaat, barbecue, popcorn, cotton candy, and dessert bars. Request a booking.',
  path: '/services/stall',
});

export default function StallServicePage() {
  const features = [
    "Live cooking stations and custom street food counters",
    "Live hot dosa grills, spicy pani puri, and chaat counters",
    "Traditional hot pudding boilers and filter coffee counters",
    "Experienced counter chefs putting on exciting cooking shows",
    "Clean, custom wooden or gold-accented stall designs",
    "Setups that fit small birthday parties and grand wedding receptions"
  ];

  return (
    <div className="bg-background min-h-screen text-foreground pt-28 lg:pt-36 pb-16">
      <ServiceJsonLd
        name="Live Food Stalls"
        description="Live cooking stations and street-food counters in Kanyakumari — dosa grills, pani puri, chaat, filter coffee, and custom stall designs."
        slug="/services/stall"
      />
      {/* Visible FAQ below is mirrored here — Google requires schema to match the page */}
      <JsonLd
        data={{
          '@type': 'FAQPage',
          '@id': `${absoluteUrl('/services/stall')}#faq`,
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
          <span className="text-brass">Stall</span>
        </div>

        {/* Header Title */}
        <div className="space-y-4 text-center lg:text-left">
          <span className="text-brass-ink text-xs uppercase font-extrabold tracking-widest bg-brass/10 border border-brass/20 px-3 py-1 rounded-full">
            Our Services
          </span>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground leading-none pt-2">
            Live food stalls <span className="font-serif italic text-brass">& cooking counters</span> in Kanyakumari
          </h1>
          <p className="text-foreground/80 text-sm md:text-base leading-relaxed max-w-2xl">
            Fun live food shows and fresh hot snacks. Add excitement to your events with our custom street counters and live snack setups.
          </p>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-video rounded-3xl overflow-hidden shadow-lg border border-border bg-card">
          <Image
            src="https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=1000&q=75"
            alt="Live food stalls and counters"
            fill
            sizes="(max-width: 1024px) 100vw, 900px"
            preload
            fetchPriority="high"
            className="object-cover"
          />
        </div>

        {/* Inclusions Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="space-y-6">
            <h2 className="font-extrabold text-xl text-brass border-b border-border pb-3">What We Provide</h2>
            <ul className="space-y-3.5 text-xs font-bold text-foreground/80">
              {features.map((feat, idx) => (
                <li key={idx} className="flex items-start space-x-2.5">
                  <div className="bg-carmine/15 p-1 rounded text-carmine shrink-0 mt-0.5"><Check className="h-4 w-4" /></div>
                  <span className="leading-relaxed">{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-card border border-border p-6 rounded-3xl space-y-6 shadow-sm">
            <div className="space-y-2">
              <span className="text-brass text-[10px] font-black uppercase tracking-wider block">Booking Request</span>
              <h3 className="font-extrabold text-lg text-foreground">Custom Live Stalls</h3>
              <p className="text-xs text-foreground/70 leading-relaxed">
                Set up your live stations. We handle small family get-togethers and big company events.
              </p>
            </div>
            
            <div className="space-y-3 text-xs font-bold text-foreground/85">
              <div className="flex justify-between border-b border-border/50 pb-2.5">
                <span className="text-foreground/70">Stall Design Options</span>
                <span>Traditional Wooden or Gold Metallic</span>
              </div>
              <div className="flex justify-between border-b border-border/50 pb-2.5">
                <span className="text-foreground/70">Live Counters Included</span>
                <span>Chaat, Snacks & Hot Drinks</span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="text-foreground/70">Counter Chef Crew</span>
                <span className="text-brass">Included with Equipment Setup</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <InquireServiceButton
                label="Book Service"
                className="w-full py-3 bg-carmine hover:bg-carmine/90 text-bone text-xs font-bold rounded-xl shadow-md transition cursor-pointer flex items-center justify-center space-x-1.5"
              />
              <a
                href="tel:+918508404151"
                className="w-full py-3 border border-border hover:bg-foreground/5 text-foreground text-xs font-bold rounded-xl transition flex items-center justify-center space-x-1.5"
              >
                <Phone className="h-4 w-4 text-brass" />
                <span>Call Expert</span>
              </a>
            </div>
          </div>
        </div>

        {/* How we serve your event */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-foreground">
            How we serve your event
          </h2>
          <p className="text-sm leading-relaxed text-foreground/75">
            Pick the counters your guests will enjoy — dosa grills, chaat, barbecue, popcorn,
            cotton candy, or dessert bars. We bring the stall, equipment, and counter chefs,
            set everything up before your guests arrive, cook live in front of them, and pack
            up after the event. See the dishes on our{' '}
            <Link href="/menu" className="font-semibold text-brass hover:text-carmine transition">catering menu</Link> and
            our <Link href="/packages" className="font-semibold text-brass hover:text-carmine transition">per-plate catering packages</Link>.
            New to counters? The guide to{' '}
            <Link href="/blog/live-food-counters-for-weddings" className="font-semibold text-brass hover:text-carmine transition">live food counters at weddings</Link>{' '}
            shows which stalls suit which event.
          </p>
        </div>

        <AreasWeServe />

        <FaqSection
          faqs={FAQS}
          heading="Live stall questions"
          intro="Answers about live counters, pricing, and event sizes."
          id="stall-faq-heading"
        />

      </div>
    </div>
  );
}
