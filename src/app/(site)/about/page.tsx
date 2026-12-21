import React from 'react';
import Image from 'next/image';
import type { Metadata } from 'next';
import { Target, Flame, Heart, ShieldAlert, ChefHat, Check } from 'lucide-react';
import PageIntro from '@/components/PageIntro';
import BreadcrumbsJsonLd from '@/components/BreadcrumbsJsonLd';
import JsonLd from '@/components/JsonLd';
import { absoluteUrl, pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'About DD Cookers: Caterers since 2010',
  description:
    'Learn about DD Cookers, our central kitchen, food safety rules, and expert chefs serving Tirunelveli since 2010. Call or WhatsApp 918508404151.',
  path: '/about',
});

export default function AboutPage() {
  const chefs = [
    {
      id: '1',
      name: "Master Chef Velu",
      designation: "Executive Head Chef",
      specialty: "Traditional Banquets & Slow Grills",
      experience: 15,
      bio: "Chef Velu spent over a decade perfecting real Indian and continental recipes. He picks the dishes for our main event buffets.",
      imageUrl: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: '2',
      name: "Sous Chef Karthik",
      designation: "Sous Chef",
      specialty: "Live Cooking Stations",
      experience: 9,
      bio: "Chef Karthik runs our famous live pasta, pizza, and noodle stations with fun show-style cooking and fast service.",
      imageUrl: "https://images.unsplash.com/photo-1721924960760-bb134eb9c679?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: '3',
      name: "Chef Deepa",
      designation: "Pastry & Dessert Chef",
      specialty: "Handmade Sweets & Sweet Bars",
      experience: 10,
      bio: "Chef Deepa picks our sweet spreads, cotton candy machines, popcorn bars, and traditional hot pudding counters.",
      imageUrl: "https://images.unsplash.com/photo-1709396759790-9051f0c1801a?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return (
    <div className="bg-background min-h-screen text-foreground">
      <BreadcrumbsJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ]}
      />
      <JsonLd
        data={{
          '@type': 'AboutPage',
          '@id': `${absoluteUrl('/about')}#about`,
          name: 'About DD Cookers',
          description:
            'DD Cookers is a traditional catering and live cooking service in Tirunelveli, running since 2010 with a central kitchen, master chefs, and 50+ trained servers.',
          url: absoluteUrl('/about'),
          about: { '@id': `${absoluteUrl('/')}#business` },
        }}
      />
      
      <PageIntro
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About Us' }]}
        eyebrow="Our story"
        title={<>About <span className="font-serif font-normal italic text-brass">DD Cookers</span></>}
        description="Bringing top catering and live cooking stations to Tirunelveli since 2010."
      />

      {/* 2. Story & Timeline */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <span className="text-brass text-xs uppercase font-extrabold tracking-wider block">Our Journey</span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-foreground leading-tight">
            Serving Happiness Since <span className="font-serif italic text-brass">2010</span>
          </h2>
          <p className="text-foreground/80 leading-relaxed text-sm md:text-base">
            DD Cookers started in 2010 in Tirunelveli with one clear goal: to bring delicious, authentic flavors together with fun live cooking shows. Over the years, we grew from small birthday parties to multi-cuisine buffet menus for big wedding receptions and corporate events.
          </p>
          <p className="text-foreground/75 leading-relaxed text-sm">
            We work from a modern central kitchen with hot-food carriers to serve hot dishes. Whether it is a small housewarming of 50 guests or a grand reception of 1000+, we give every event the same cooking care.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
            <div className="border-l-4 border-brass pl-4">
              <h3 className="font-extrabold text-lg text-brass">Established</h3>
              <p className="text-xs text-foreground/70 mt-1">Catering since 2010 in Tirunelveli.</p>
            </div>
            <div className="border-l-4 border-carmine pl-4">
              <h3 className="font-extrabold text-lg text-carmine">Kitchen Scale</h3>
              <p className="text-xs text-foreground/70 mt-1">Set up for up to 5000+ meals a day.</p>
            </div>
          </div>
        </div>
        <div className="relative h-[400px] w-full rounded-3xl overflow-hidden shadow-xl border border-border">
          <Image
            src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=75"
            alt="Chefs preparing catering feast"
            fill
            sizes="(max-width: 1023px) 100vw, 640px"
            className="object-cover"
          />
        </div>
      </section>

      {/* 3. Vision & Mission Cards */}
      <section className="py-16 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-card border border-border p-8 rounded-3xl text-center space-y-4 transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-lg">
            <div className="mx-auto inline-flex bg-carmine/15 p-3 rounded-2xl text-carmine">
              <Target className="h-6 w-6 text-carmine" />
            </div>
            <h3 className="font-extrabold text-lg text-brass">Our Mission</h3>
            <p className="text-xs text-foreground/70 leading-relaxed">
              To make great, clean event buffets with top local ingredients, expert cooking methods, and custom menus.
            </p>
          </div>

          <div className="bg-card border border-border p-8 rounded-3xl text-center space-y-4 transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-lg">
            <div className="mx-auto inline-flex bg-brass/15 p-3 rounded-2xl text-brass">
              <Flame className="h-6 w-6 text-brass" />
            </div>
            <h3 className="font-extrabold text-lg text-brass">Our Vision</h3>
            <p className="text-xs text-foreground/70 leading-relaxed">
              To be the top catering brand in Tirunelveli, known for mixing multi-cuisine setups with live, show-style snack stations.
            </p>
          </div>

          <div className="bg-card border border-border p-8 rounded-3xl text-center space-y-4 transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-lg">
            <div className="mx-auto inline-flex bg-carmine/15 p-3 rounded-2xl text-carmine">
              <Heart className="h-6 w-6 text-carmine" />
            </div>
            <h3 className="font-extrabold text-lg text-brass">Core Values</h3>
            <p className="text-xs text-foreground/70 leading-relaxed">
              Complete food safety, clear ingredient info, quick event planning, and warm service for every guest.
            </p>
          </div>

        </div>
      </section>

      {/* 4. Hygiene & Safety Commitment */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-gradient-to-r from-[#B32E33] to-[#6E151A] text-bone rounded-3xl p-8 md:p-12 shadow-xl grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-flex bg-black/20 p-2.5 rounded-xl text-bone">
              <ShieldAlert className="h-6 w-6 text-brass" />
            </div>
            <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-bone">
              Food Safety & Clean Kitchen Rules
            </h3>
            <p className="text-bone text-sm md:text-base leading-relaxed">
              Hygiene comes first for us. We run strict kitchen checks, heat-clean all cookware, and check staff health regularly. From storage to the buffet table, food is kept clean and at the right temperature.
            </p>
          </div>
          <div className="bg-black/40 p-6 rounded-2xl border border-white/25 space-y-4 text-sm backdrop-blur-md">
            <p className="font-bold border-b border-white/25 pb-2 text-bone tracking-wide">
              Our Commitments:
            </p>
            <p className="flex items-start space-x-2.5 leading-relaxed text-bone">
              <Check className="h-4 w-4 text-brass shrink-0 mt-0.5" />
              <span>Sourced fresh daily from local vendors</span>
            </p>
            <p className="flex items-start space-x-2.5 leading-relaxed text-bone">
              <Check className="h-4 w-4 text-brass shrink-0 mt-0.5" />
              <span>Clean transport & hot-food delivery containers</span>
            </p>
            <p className="flex items-start space-x-2.5 leading-relaxed text-bone">
              <Check className="h-4 w-4 text-brass shrink-0 mt-0.5" />
              <span>Biodegradable tableware & strict waste clearing</span>
            </p>
          </div>
        </div>
      </section>

      {/* 5. Chefs Profiles Grid */}
      <section id="chefs" className="py-20 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-brass text-xs uppercase font-extrabold tracking-wider block">Our Kitchen Team</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-foreground">
              Meet Our <span className="font-serif italic text-brass">Master Chefs</span>
            </h2>
            <p className="text-foreground/70 text-sm leading-relaxed">
              Our kitchen team brings decades of combined cooking experience to create special recipes for your guests.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {chefs.map((chef) => (
              <div
                key={chef.id}
                className="group bg-card border border-border hover:border-brass/40 rounded-3xl overflow-hidden hover:shadow-lg transition duration-300"
              >
                <div className="relative h-72 w-full overflow-hidden bg-card">
                  <Image
                    src={chef.imageUrl}
                    alt={chef.name}
                    fill
                    /* Trailing 33vw is never reached by browsers (the px clause
                       above is unconditional); it keeps small widths in the
                       srcset that Next generates from this sizes string. */
                    sizes="(max-width: 767px) 100vw, 384px, 33vw"
                    className="object-cover group-hover:scale-105 transition duration-550"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#240808]/90 via-transparent to-transparent flex items-end p-6">
                    <div>
                      <h3 className="text-bone font-extrabold text-xl">{chef.name}</h3>
                      <p className="text-brass text-xs font-bold uppercase tracking-wider mt-0.5">{chef.designation}</p>
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex justify-between items-center text-[10px] font-bold text-foreground/70 border-b border-border pb-3">
                    <span className="flex items-center space-x-1">
                      <ChefHat className="h-4 w-4 text-brass shrink-0" />
                      <span>{chef.specialty}</span>
                    </span>
                    <span>{chef.experience} Yrs Exp</span>
                  </div>
                  <p className="text-xs text-foreground/75 leading-relaxed italic">
                    &quot;{chef.bio}&quot;
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
