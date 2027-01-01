import React from 'react';
import Image from 'next/image';
import type { Metadata } from 'next';
import { Target, Flame, Heart, ShieldCheck, Check } from 'lucide-react';
import PageIntro from '@/components/PageIntro';
import BreadcrumbsJsonLd from '@/components/BreadcrumbsJsonLd';
import JsonLd from '@/components/JsonLd';
import { absoluteUrl, pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'About DD Cookers: Caterers since 2010',
  description:
    'Learn about DD Cookers, our central kitchen, food safety rules, and expert chefs serving Kanyakumari since 2010. Call or WhatsApp 918508404151.',
  path: '/about',
});

export default function AboutPage() {
  const teamMembers = [
    {
      id: '1',
      name: "Dhinesh",
      designation: "Managing Director",
      bio: "Leading the vision and operations with a commitment to delivering exceptional catering experiences.",
      imageUrl: "/images/team/dhinesh.jpg",
    },
    {
      id: '2',
      name: "Bharath",
      designation: "Manager",
      bio: "Managing daily operations and ensuring every event runs smoothly and efficiently.",
      imageUrl: "/images/team/bharath-v2.jpg",
    },
    {
      id: '3',
      name: "Sakthivel",
      designation: "Supervisor",
      bio: "Overseeing on-site activities and coordinating the team to maintain quality service at every event.",
      imageUrl: "/images/team/sakthivel.jpg",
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
            'DD Cookers is a traditional catering and live cooking service in Kanyakumari, running since 2010 with a central kitchen, master chefs, and 50+ trained servers.',
          url: absoluteUrl('/about'),
          about: { '@id': `${absoluteUrl('/')}#business` },
        }}
      />
      
      <PageIntro
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About Us' }]}
        eyebrow="Our story"
        title={<>About <span className="font-serif font-normal italic text-brass">DD Cookers</span></>}
        description="Bringing top catering and live cooking stations to Kanyakumari since 2010."
      />

      {/* 2. Story & Timeline */}
      <section className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="space-y-6">
          <span className="text-brass text-xs uppercase font-extrabold tracking-wider block">Our Journey</span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-foreground leading-tight">
            Serving Happiness Since <span className="font-serif italic text-brass">2010</span>
          </h2>
          <p className="text-foreground/80 leading-relaxed text-sm md:text-base">
            DD Cookers started in 2010 in Kanyakumari with one clear goal: to bring delicious, authentic flavors together with fun live cooking shows. Over the years, we grew from small birthday parties to multi-cuisine buffet menus for big wedding receptions and corporate events.
          </p>
          <p className="text-foreground/75 leading-relaxed text-sm">
            We work from a modern central kitchen with hot-food carriers to serve hot dishes. Whether it is a small housewarming of 50 guests or a grand reception of 1000+, we give every event the same cooking care.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
            <div className="border-l-4 border-brass pl-4">
              <h3 className="font-extrabold text-lg text-brass">Established</h3>
              <p className="text-xs text-foreground/70 mt-1">Catering since 2010 in Kanyakumari.</p>
            </div>
            <div className="border-l-4 border-carmine pl-4">
              <h3 className="font-extrabold text-lg text-carmine">Kitchen Scale</h3>
              <p className="text-xs text-foreground/70 mt-1">Set up for up to 5000+ meals a day.</p>
            </div>
          </div>
        </div>
        <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-xl border border-border">
          <Image
            src="/images/about-journey.jpg"
            alt="DD Cookers catering team standing outside their kitchen in Kanyakumari"
            fill
            preload
            fetchPriority="high"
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
              To be the top catering brand in Kanyakumari, known for mixing multi-cuisine setups with live, show-style snack stations.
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
      <section lang="ta" className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="relative overflow-hidden rounded-3xl border border-brass/35 bg-gradient-to-br from-[#FAF4E6]/85 via-card to-card p-6 sm:p-8 md:p-12 shadow-xl">
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-brass/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-carmine/10 blur-3xl" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-carmine/20 bg-carmine/10 text-carmine">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="font-tamil-script text-2xl sm:text-3xl md:text-4xl font-bold leading-[1.45] text-foreground">
                தரமும் சுகாதாரமும் எங்கள் முன்னுரிமை!
              </h2>
              <p className="font-tamil-script text-sm sm:text-base leading-[1.8] text-foreground/80">
                ஒவ்வொரு உணவிலும் சிறந்த தரம், தூய்மை மற்றும் சுவையை உறுதி செய்து, உங்கள் நிகழ்வுகளை சிறப்பாக்குகிறோம்.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <h3 className="font-tamil-script text-sm sm:text-base font-bold text-carmine border-b border-border/80 pb-2.5">
                எங்கள் சிறப்பம்சங்கள்
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  'தரமான மூலப்பொருட்கள்',
                  'சுத்தமான சமையல் சூழல்',
                  'பாதுகாப்பான உணவு தயாரிப்பு',
                  'சிறந்த பரிமாறுதல் மற்றும் சேவை',
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-border/80 bg-background/80 p-4 shadow-xs transition-colors hover:border-brass/50"
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-carmine/10 text-carmine">
                      <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span className="font-tamil-script text-sm font-semibold leading-snug text-foreground">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Team Profiles Grid */}
      <section id="team" className="py-14 sm:py-20 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 space-y-3">
            <span className="text-brass text-xs uppercase font-extrabold tracking-wider block">Our Team</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-foreground">
              Meet Our <span className="font-serif italic text-brass">Team</span>
            </h2>
            <p className="text-foreground/70 text-sm leading-relaxed">
              Behind every successful event is a dedicated team committed to quality, coordination, and customer satisfaction.
            </p>
          </div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="group bg-card border border-border hover:border-brass/40 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 flex flex-col"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-stats-bg/60">
                  <Image
                    src={member.imageUrl}
                    alt={`${member.name} — ${member.designation}`}
                    fill
                    sizes="(max-width: 767px) 100vw, 320px"
                    className="object-cover object-top group-hover:scale-103 transition duration-500"
                  />
                </div>
                <div className="p-6 space-y-2 flex-1 flex flex-col">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-foreground">{member.name}</h3>
                    <p className="text-carmine text-xs font-bold uppercase tracking-wider mt-0.5">{member.designation}</p>
                  </div>
                  <p className="text-xs text-foreground/75 leading-relaxed pt-1">
                    {member.bio}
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
