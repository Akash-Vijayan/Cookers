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
    question: 'What group sizes can your cooking team handle?',
    answer:
      'We cook for 50 guests at small functions up to 5000+ meals a day for big weddings, temple festivals, and company events.',
  },
  {
    question: 'Do you buy the ingredients or do I?',
    answer:
      'Both options are open. You can give us your grocery list, or our team buys fresh spices, oils, and vegetables from local vendors on the day of your event.',
  },
  {
    question: 'Where does bulk cooking take place?',
    answer:
      'At our 2000+ sq. ft. central kitchen in Yezhusattupathu, Kanyakumari, or on site at your venue when the function needs live cooking.',
  },
];

export const metadata: Metadata = pageMeta({
  title: 'Bulk Cooking & Master Chefs in Kanyakumari',
  description:
    'Bulk cooking in Kanyakumari by master chefs. Traditional recipes for grand weddings, temple festivals, and family functions. Call 918508404151.',
  path: '/services/cooking',
});

export default function CookingServicePage() {
  const features = [
    "Traditional bulk cooking setups run by experienced master chefs",
    "Strict hygiene rules and kitchen safety standards",
    "Custom recipe changes and cooking for any group size",
    "Fresh local ingredients, raw spices, and pure cooking oils",
    "Big cookware and hot vessel transport support",
    "Master kitchen team handles grand wedding and temple feast sizes"
  ];

  return (
    <div className="bg-background min-h-screen text-foreground pt-28 lg:pt-36 pb-16">
      <ServiceJsonLd
        name="Cooking Services"
        description="Traditional bulk cooking in Kanyakumari — master chefs, strict hygiene, custom recipes, and big-batch preparation for 50 to 5000+ guests."
        slug="/services/cooking"
      />
      {/* Visible FAQ below is mirrored here — Google requires schema to match the page */}
      <JsonLd
        data={{
          '@type': 'FAQPage',
          '@id': `${absoluteUrl('/services/cooking')}#faq`,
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
          <span className="text-brass">Cooking</span>
        </div>

        {/* Header Title */}
        <div className="space-y-4 text-center lg:text-left">
          <span className="text-brass-ink text-xs uppercase font-extrabold tracking-widest bg-brass/10 border border-brass/20 px-3 py-1 rounded-full">
            Our Services
          </span>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground leading-none pt-2">
            Bulk cooking & master chef <span className="font-serif italic text-brass">service in Kanyakumari</span>
          </h1>
          <p className="text-foreground/80 text-sm md:text-base leading-relaxed max-w-2xl">
            Enjoy homemade-style South Indian cooking the traditional way, in any quantity. We cook in bulk with old family recipes and trained chef teams to make your feast great.
          </p>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-video rounded-3xl overflow-hidden shadow-lg border border-border bg-card">
          <Image
            src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=75"
            alt="Professional cooking setup"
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
              <h3 className="font-extrabold text-lg text-foreground">Custom Cooking Packages</h3>
              <p className="text-xs text-foreground/70 leading-relaxed">
                Plan your exact menu size and ingredients. We handle bulk cooking events from 50 to 5000+ guests in Kanyakumari.
              </p>
            </div>
            
            <div className="space-y-3 text-xs font-bold text-foreground/85">
              <div className="flex justify-between border-b border-border/50 pb-2.5">
                <span className="text-foreground/70">Service Location</span>
                <span>Kanyakumari & Surroundings</span>
              </div>
              <div className="flex justify-between border-b border-border/50 pb-2.5">
                <span className="text-foreground/70">Ingredient Options</span>
                <span>You Provide or We Buy</span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="text-foreground/70">Chef Team</span>
                <span className="text-brass">Master Cooking Team</span>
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
            Tell us your function type, guest count, and venue. Our master chefs plan the
            menu, buy fresh ingredients on the morning of your event, and cook in big batches
            with traditional cookware. The food travels hot to your venue, where our team
            serves or hands it over as a buffet. Check the dishes on our{' '}
            <Link href="/menu" className="font-semibold text-brass hover:text-carmine transition">catering menu</Link> or
            pick a ready <Link href="/packages" className="font-semibold text-brass hover:text-carmine transition">catering package</Link>.
          </p>
        </div>

        <AreasWeServe />

        <FaqSection
          faqs={FAQS}
          heading="Cooking questions"
          intro="Answers about bulk cooking, ingredients, and pricing."
          id="cooking-faq-heading"
        />

      </div>
    </div>
  );
}
