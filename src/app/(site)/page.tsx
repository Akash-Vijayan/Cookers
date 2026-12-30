import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { 
  ChevronRight, 
  Check, 
  MapPin, 
  ChefHat, 
  Flame,
  UtensilsCrossed
} from 'lucide-react';
import HeroQuoteForm from '@/components/HeroQuoteForm';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import GalleryLightbox from '@/components/GalleryLightbox';
import SignatureMenuTeaser from '@/components/SignatureMenuTeaser';
import StatsSection from '@/components/StatsSection';
import FaqSection from '@/components/FaqSection';
import JsonLd from '@/components/JsonLd';
import { SITE_NAME, SITE_URL, absoluteUrl, pageMeta } from '@/lib/seo';

const HOME_TITLE = 'Wedding Caterers in Kanyakumari';

// Visible FAQ below — the FAQPage JSON-LD mirrors this exact array
// (Google requires schema to match what users can see).
const HOME_FAQS = [
  {
    question: 'What should I look for in the best catering in Kanyakumari?',
    answer:
      'Compare menu style, per-plate prices, food safety, and staff size. DD Cookers publishes its prices, cooks fresh in a central kitchen with hot-food carriers, and serves 50 to 1000+ guests with 50+ uniformed staff — catering across Kanyakumari district since 2010.',
  },
  {
    question: 'Do you handle marriage and wedding catering in Nagercoil?',
    answer:
      'Yes. We handle wedding and marriage catering across Kanyakumari district — Nagercoil, Marthandam, Thuckalay, Colachel, and Kovalam — with banana leaf meals, decorated buffets, and live food counters.',
  },
  {
    question: 'What kind of food do you serve?',
    answer:
      'Traditional South Indian homemade-style food: tiffin items, biryanis, traditional gravies, sweets, banana leaf feasts, plus live stalls like dosa grills and chaat counters.',
  },
];

export const metadata: Metadata = {
  ...pageMeta({
    title: HOME_TITLE,
    description:
      'DD Cookers offers traditional catering in Kanyakumari since 2010. Weddings, company events, and family feasts. Call or WhatsApp 918508404151.',
    path: '/',
  }),
  // Absolute title bypasses the "%s | DD Cookers" template so the brand
  // is never appended twice on the home page.
  title: { absolute: `${HOME_TITLE} | DD Cookers` },
};

export default function HomePage() {
  const testimonials = [
    {
      name: "Senthil Nathan",
      rating: 5,
      text: "The catering for our wedding was wonderful! All our guests loved the traditional taste, especially the live dessert stations. Highly recommended!",
      date: "August 2026"
    },
    {
      name: "Priya Rajan",
      rating: 5,
      text: "Professional company event setup. On-time service, clean containers, and good menu change options. Will hire again.",
      date: "July 2026"
    },
    {
      name: "Murugan Subramanian",
      rating: 5,
      text: "We ordered the House Warming buffet package. Great taste, big portions, and a clean setup. Wonderful service!",
      date: "June 2026"
    },
    {
      name: "Kavitha Ramesh",
      rating: 4,
      text: "Skilled cooking team and amazing setup. The chat and live counters kept the kids entertained. Worth every rupee.",
      date: "May 2026"
    },
    {
      name: "Arun Kumar",
      rating: 5,
      text: "Great tastes and beautiful presentation. Their team took care of everything, from buffet setup to cleaning. 10/10 service.",
      date: "April 2026"
    }
  ];

  const galleryImages = [
    {
      url: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80",
      caption: "Elegant Ballroom Buffet Presentation"
    },
    {
      url: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
      caption: "Live Grill & Outdoor Buffet Stations"
    },
    {
      url: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80",
      caption: "Freshly Made Dessert Counters"
    },
    {
      url: "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=800&q=80",
      caption: "Authentic South Indian Traditional Rice Spread"
    },
    {
      url: "https://images.unsplash.com/photo-1578849278619-e73505e9610f?auto=format&fit=crop&w=800&q=80",
      caption: "Grand Wedding Hall Dining Arrangement"
    },
    {
      url: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=800&q=80",
      caption: "Fresh Seafood & Live Cooking Display"
    },
    {
      url: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80",
      caption: "Royal Biryani & Spicy Curry Gravies"
    },
    {
      url: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80",
      caption: "Crispy Appetizer & Snack Counter Setup"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-300">

      <JsonLd
        data={{
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: SITE_NAME,
          url: SITE_URL,
          publisher: { "@id": `${SITE_URL}/#business` },
        }}
      />

      <JsonLd
        data={{
          '@type': 'FAQPage',
          '@id': `${absoluteUrl('/')}#faq`,
          mainEntity: HOME_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        }}
      />

      {/* 1. HERO BANNER WITH KANNIYAKUMARI COASTAL SUNRISE THEME */}
      {/* pt must clear the fixed header (top bar + nav = 69px mobile,
          98px lg) or the eyebrow badge slides under the navbar */}
      <section className="relative min-h-[92svh] flex items-end justify-center pt-24 pb-6 lg:pt-32 lg:pb-0 border-b border-border/60 overflow-hidden bg-transparent">
        
        {/* Kanniyakumari Coastal Sunrise Background Image Layer */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image
            src="/images/hero-bg.png"
            alt="Kanniyakumari Coastal Background - DD Cookers"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center sm:object-bottom filter contrast-[1.02]"
          />
          {/* Subtle soft gradient to seamlessly blend into light theme */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5]/20 via-transparent to-[#FAF8F5]/30 pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#FAF8F5] via-[#FAF8F5]/50 to-transparent pointer-events-none" />
        </div>

        {/* Aligned to the same max-w-7xl container as the navbar, footer and
            every other section so both columns line up with the site grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            
            {/* Left Column: Founder Photo (Prominent & Grounded at Shoreline) */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-start justify-end relative order-2 lg:order-1 self-end">
              
              <div className="relative flex w-full max-w-[460px] items-end justify-center sm:max-w-[500px] lg:max-w-[450px] xl:max-w-[480px] lg:justify-start">
                {/* Founder image grounded at bottom with gentle feather mask */}
                <Image
                  src="/images/founder.png"
                  alt="Managing Director & Founder - DD Cookers"
                  width={822}
                  height={932}
                  priority
                  sizes="(max-width: 640px) 92vw, 500px"
                  className="h-auto w-full object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_88%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_88%,transparent_100%)]"
                />
              </div>

            </div>

            {/* Right Column: Eyebrow, Headline, Paragraph, Glassmorphism Estimate Form */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left order-1 lg:order-2 pb-6 lg:pb-10 self-center lg:self-end">
              
              <div className="max-w-2xl mx-auto lg:mx-0 space-y-4">
                {/* Eyebrow Badge */}
                <div className="inline-flex items-center space-x-2 px-3.5 py-1 border border-brass/40 rounded-full">
                  <span className="h-1.5 w-1.5 rounded-full bg-brass" />
                  <span className="text-[11px] sm:text-xs font-medium tracking-wide text-brass">
                    Trusted caterer in Kanyakumari since 2010
                  </span>
                </div>

                {/* Bold Serif Headline — the H1 carries the main keyword */}
                <h1 className="max-w-[19ch] text-balance font-serif text-4xl font-normal leading-[1.14] text-foreground sm:text-5xl lg:text-6xl">
                  Wedding Caterers in Kanyakumari — Great Cooking for <span className="italic font-normal text-brass underline decoration-brass/30 underline-offset-8">Unforgettable</span> Days.
                </h1>

                {/* Supporting Subtext */}
                <p className="text-base font-light leading-[1.6] text-foreground/75 sm:text-lg lg:text-xl">
                  Homemade-style South Indian recipes, freshly cooked and served with a smile. DD Cookers handles your cooking, catering, and stalls so you can enjoy the celebration.
                </p>
              </div>

              {/* Glassmorphism Lead-Gen Form ("Bespoke Catering Estimate") */}
              <div className="max-w-xl mx-auto lg:mx-0">
                <HeroQuoteForm />
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP BELOW THE FOLD WITH ANIMATED COUNTER */}
      <StatsSection />

      {/* 3. GREETING CITATION */}
      <section className="relative bg-stats-bg/45 py-16 text-center sm:py-20">
        <div className="max-w-5xl mx-auto px-4">
          <span className="text-brass text-xs font-semibold tracking-wide uppercase block mb-4">Our Core Promise</span>
          {/* Tamil quote: only the Tamil glyphs carry the Noto font — the
              ASCII quotes/spaces/exclamation stay in Fraunces so the browser
              never fetches Noto's 37KB latin subset for 5 characters. */}
          <p lang="ta" className="font-serif text-2xl font-medium leading-[1.55] text-foreground sm:text-3xl md:text-4xl">
            &quot;<span className="font-tamil-script">சுவையும்</span>{' '}
            <span className="font-tamil-script">தரமும்</span>{' '}
            <span className="font-tamil-script">எங்கள்</span>{' '}
            <span className="font-tamil-script">அடையாளம்</span>!&quot;
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-brass to-transparent mx-auto mt-7" />
        </div>
      </section>

      {/* 4. INTERACTIVE SIGNATURE FEAST & MENU TEASER (NEW!) */}
      <section className="py-20 bg-background/50 border-y border-border/40 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-brass text-xs font-semibold tracking-wide uppercase block">
              Our Menu Packages
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground font-serif">
              Explore Our <span className="italic text-brass font-normal">Popular Feasts</span>
            </h2>
            <p className="text-foreground/75 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto font-light">
              From traditional wedding banana leaf meals to big company buffets, pick a menu that fits your event.
            </p>
          </div>

          {/* Interactive Menu Showcase Component */}
          <SignatureMenuTeaser />
        </div>
      </section>

      {/* 5. SERVICES OVERVIEW */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-carmine text-xs font-semibold tracking-wide uppercase block">
            Our Specialties
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground pt-2">
            Reliable <span className="font-serif italic text-brass">Catering</span> Services
          </h2>
          <p className="text-foreground/75 text-sm leading-relaxed max-w-lg mx-auto">
            Pick the service style that fits your celebration. We keep the same high standards for every meal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <Link
            href="/services/cooking"
            className="group relative bg-card border border-border p-8 rounded-2xl shadow-md hover:shadow-2xl hover:border-brass/50 transition-all duration-300 flex flex-col justify-between overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-brass/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform" />
            <div className="space-y-4 relative z-10">
              <div className="w-12 h-12 bg-carmine/10 border border-carmine/20 rounded-xl flex items-center justify-center text-carmine mb-2">
                <ChefHat className="h-6 w-6" />
              </div>
              <span className="text-xs font-medium text-muted-foreground block">Cooking service</span>
              <h3 className="text-2xl font-bold text-foreground group-hover:text-brass transition">
                Pure Traditional Cooking
              </h3>
              <p className="text-xs text-foreground/70 leading-relaxed">
                You give us the ingredients and grocery list. Our expert cooks make tasty, traditional feasts at your place or in our central kitchen.
              </p>
            </div>
            <div className="pt-6 border-t border-border/40 mt-6 flex items-center text-xs font-bold text-brass group-hover:translate-x-1 transition-transform relative z-10">
              <span>Explore Cooking Service</span>
              <ChevronRight className="h-4 w-4 ml-1" />
            </div>
          </Link>

          <Link
            href="/services/catering"
            className="group relative bg-card border border-brass/40 p-8 rounded-2xl shadow-xl hover:shadow-2xl hover:border-brass transition-all duration-300 flex flex-col justify-between overflow-hidden ring-1 ring-brass/10"
          >
            <div className="absolute top-4 right-4 bg-brass text-white text-[11px] font-medium px-2.5 py-1 rounded">
              Most Popular
            </div>
            <div className="space-y-4 relative z-10">
              <div className="w-12 h-12 bg-brass/15 border border-brass/30 rounded-xl flex items-center justify-center text-brass mb-2">
                <UtensilsCrossed className="h-6 w-6" />
              </div>
              <span className="text-xs font-medium text-muted-foreground block">Catering service</span>
              <h3 className="text-2xl font-bold text-foreground group-hover:text-brass transition">
                Complete Catering Service
              </h3>
              <p className="text-xs text-foreground/70 leading-relaxed">
                Complete food service for your event: cooking, transport, uniformed servers, buffet counters, banana leaf setup, and cleaning.
              </p>
            </div>
            <div className="pt-6 border-t border-border/40 mt-6 flex items-center text-xs font-bold text-brass group-hover:translate-x-1 transition-transform relative z-10">
              <span>Explore Catering Service</span>
              <ChevronRight className="h-4 w-4 ml-1" />
            </div>
          </Link>

          <Link
            href="/services/stall"
            className="group relative bg-card border border-border p-8 rounded-2xl shadow-md hover:shadow-2xl hover:border-brass/50 transition-all duration-300 flex flex-col justify-between overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-brass/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform" />
            <div className="space-y-4 relative z-10">
              <div className="w-12 h-12 bg-carmine/10 border border-carmine/20 rounded-xl flex items-center justify-center text-carmine mb-2">
                <Flame className="h-6 w-6" />
              </div>
              <span className="text-xs font-medium text-muted-foreground block">Live stalls</span>
              <h3 className="text-2xl font-bold text-foreground group-hover:text-brass transition">
                Live Food Stalls
              </h3>
              <p className="text-xs text-foreground/70 leading-relaxed">
                Fun live cooking stalls and street food counters. Your guests watch hot sizzlers, chaat, and more being made fresh in front of them.
              </p>
            </div>
            <div className="pt-6 border-t border-border/40 mt-6 flex items-center text-xs font-bold text-brass group-hover:translate-x-1 transition-transform relative z-10">
              <span>Explore Live Stalls</span>
              <ChevronRight className="h-4 w-4 ml-1" />
            </div>
          </Link>

        </div>
      </section>

      {/* 6. THE 4-STEP CULINARY EXPERIENCE TIMELINE (NEW!) */}
      <section className="py-20 bg-background border-y border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-brass text-xs font-semibold tracking-wide uppercase block">
              Easy Event Process
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground font-serif">
              Our 4 Simple <span className="italic text-brass font-normal">Steps</span>
            </h2>
            <p className="text-foreground/75 text-xs sm:text-sm leading-relaxed max-w-lg mx-auto font-light">
              How we turn your event plan into a great feast, from the first call to the final cleanup.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            
            {/* Step 1 */}
            <div className="bg-card border border-border/70 p-6 rounded-2xl space-y-4 hover:border-brass/40 transition-all duration-300 relative group">
              <div className="w-10 h-10 bg-brass/15 text-brass-ink font-serif font-bold text-lg rounded-xl flex items-center justify-center border border-brass/30">
                01
              </div>
              <h3 className="font-bold text-lg text-foreground group-hover:text-brass transition">
                Consultation & Tasting
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                We plan your guest count, food choices, and diet needs. Enjoy a free menu tasting session.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-card border border-border/70 p-6 rounded-2xl space-y-4 hover:border-brass/40 transition-all duration-300 relative group">
              <div className="w-10 h-10 bg-brass/15 text-brass-ink font-serif font-bold text-lg rounded-xl flex items-center justify-center border border-brass/30">
                02
              </div>
              <h3 className="font-bold text-lg text-foreground group-hover:text-brass transition">
                Ingredients & Sourcing
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                We buy 100% fresh spices, oils, and farm vegetables on the morning of your event for the best taste.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-card border border-border/70 p-6 rounded-2xl space-y-4 hover:border-brass/40 transition-all duration-300 relative group">
              <div className="w-10 h-10 bg-brass/15 text-brass-ink font-serif font-bold text-lg rounded-xl flex items-center justify-center border border-brass/30">
                03
              </div>
              <h3 className="font-bold text-lg text-foreground group-hover:text-brass transition">
                Master Chefs & Setup
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Our team reaches your venue early to set up food counters, banana leaf tables, or live stalls.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-card border border-border/70 p-6 rounded-2xl space-y-4 hover:border-brass/40 transition-all duration-300 relative group">
              <div className="w-10 h-10 bg-brass/15 text-brass-ink font-serif font-bold text-lg rounded-xl flex items-center justify-center border border-brass/30">
                04
              </div>
              <h3 className="font-bold text-lg text-foreground group-hover:text-brass transition">
                Great Service & Clean-Up
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Our 50+ uniformed staff serve at the tables, help your guests, refill dishes, and clean up everything after the event.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 7. ABOUT/CAPABILITY BLOCK */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="relative p-4">
            <div className="absolute inset-0 border border-brass/25 rounded-[32px] translate-x-3 translate-y-3 pointer-events-none" />
            <div className="relative aspect-[4/3] bg-card rounded-3xl overflow-hidden shadow-xl border border-border">
              <Image
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80"
                alt="Tasty Catering Food"
                fill
                sizes="(max-width: 1023px) 100vw, 640px"
                className="object-cover hover:scale-102 transition duration-500"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-card border border-brass/30 p-4 shadow-xl flex flex-col space-y-1 max-w-[180px] z-10 rounded-2xl">
              <span className="text-xs font-semibold text-brass block">Since 2010</span>
              <span className="font-serif italic text-3xl text-foreground font-bold">2010</span>
            </div>
          </div>

          <div className="space-y-8">
            <span className="text-brass text-xs font-semibold tracking-wide uppercase block border-b border-border pb-2 w-fit">
              Our Kitchen & Team
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground leading-tight font-serif">
              Fully Equipped for <span className="italic text-brass">Grand Events</span>
            </h2>
            <p className="text-foreground/80 leading-relaxed text-sm font-light">
              Our central kitchen is over 2000 sq. ft., built for large-scale cooking with strict hygiene standards. We can make 5000+ meals every day, with 50+ trained servers and 8+ expert chefs.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-bold text-foreground/85">
              <div className="flex items-center space-x-2">
                <div className="bg-carmine/15 p-1.5 rounded-lg text-carmine shrink-0"><Check className="h-4.5 w-4.5" /></div>
                <span>100% Menu Customization</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="bg-carmine/15 p-1.5 rounded-lg text-carmine shrink-0"><Check className="h-4.5 w-4.5" /></div>
                <span>Experienced Cooking Crew</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="bg-carmine/15 p-1.5 rounded-lg text-carmine shrink-0"><Check className="h-4.5 w-4.5" /></div>
                <span>On-Time Delivery & Transport</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="bg-carmine/15 p-1.5 rounded-lg text-carmine shrink-0"><Check className="h-4.5 w-4.5" /></div>
                <span>Flexible Event Options</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="bg-carmine/15 p-1.5 rounded-lg text-carmine shrink-0"><Check className="h-4.5 w-4.5" /></div>
                <span>On-site Buffet Management</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="bg-carmine/15 p-1.5 rounded-lg text-carmine shrink-0"><Check className="h-4.5 w-4.5" /></div>
                <span>ISO Certified Quality</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 8. GALLERY PREVIEW */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div className="space-y-3">
            <span className="text-brass text-xs font-semibold tracking-wide uppercase block">Photo Gallery</span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground font-serif">Moments from <span className="italic text-brass">Our Events</span></h2>
          </div>
          <Link
            href="/gallery"
            className="flex items-center space-x-1.5 px-6 py-3.5 border border-border hover:border-brass/50 text-foreground/80 hover:text-brass text-sm font-medium transition duration-300 rounded-xl"
          >
            <span>View full gallery</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Decoupled Interactive Gallery Lightbox */}
        <GalleryLightbox images={galleryImages} />
      </section>

      {/* 9. WHY CHOOSE US */}
      <section className="py-20 bg-background border-t border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="space-y-3">
              <span className="text-carmine text-xs font-semibold tracking-wide uppercase block">
                Why Choose Us
              </span>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight text-foreground pt-2 font-serif">
                Our <span className="italic font-normal text-brass">Standards</span>
              </h2>
              <p className="text-foreground/75 text-sm leading-relaxed max-w-xl mx-auto lg:mx-0 font-light">
                We focus on food quality, clean kitchens, and neat presentation to make your celebrations better.
              </p>
            </div>

            <div className="space-y-6 text-left max-w-xl mx-auto lg:mx-0">
              <div className="flex items-start space-x-5">
                <div className="bg-carmine/15 p-3.5 rounded-2xl text-carmine shrink-0">
                  <Flame className="h-6 w-6 text-carmine" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold text-lg text-foreground">Authentic Taste</h3>
                  <p className="text-xs text-foreground/70 leading-relaxed font-light">
                    Traditional cooking methods and special spice mixes from our experienced kitchen team give you a real home-style taste.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-5">
                <div className="bg-carmine/15 p-3.5 rounded-2xl text-carmine shrink-0">
                  <MapPin className="h-6 w-6 text-carmine" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold text-lg text-foreground">Big Central Kitchen</h3>
                  <p className="text-xs text-foreground/70 leading-relaxed font-light">
                    A big 2000+ sq. ft. central kitchen, good transport vehicles, and hot-box carriers that deliver meals hot.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-5">
                <div className="bg-carmine/15 p-3.5 rounded-2xl text-carmine shrink-0">
                  <ChefHat className="h-6 w-6 text-carmine" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold text-lg text-foreground">Experienced Chefs</h3>
                  <p className="text-xs text-foreground/70 leading-relaxed font-light">
                    Our team has experienced chefs who specialise in all kinds of banquets, traditional gravies, and live snack counters.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center relative p-6">
            <div className="absolute inset-6 border border-brass/25 rounded-full translate-x-3 translate-y-3 pointer-events-none max-w-sm mx-auto aspect-square" />
            <div className="relative w-full max-w-sm aspect-square rounded-full overflow-hidden border border-brass/35 ring-8 ring-brass/20 shadow-2xl bg-card flex items-center justify-center">
              <Image
                src="https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80"
                alt="Delicious Curry Platter"
                fill
                /* Container is max-w-sm (384px) at every breakpoint. */
                sizes="384px"
                className="object-cover hover:scale-103 transition-transform duration-700"
              />
            </div>
          </div>

        </div>
      </section>

      {/* 10. TESTIMONIALS CAROUSEL */}
      <TestimonialCarousel testimonials={testimonials} />

      {/* 11. FAQ — visible answers; FAQPage JSON-LD mirrors HOME_FAQS */}
      <div className="border-t border-border/50 py-16 sm:py-20">
        <FaqSection
          faqs={HOME_FAQS}
          heading="Catering questions, answered"
          intro="Quick answers about our food, prices, and coverage across Kanyakumari district."
          id="home-faq-heading"
        />
      </div>

    </div>
  );
}
