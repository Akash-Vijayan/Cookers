'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight, Image as ImageIcon, ArrowUpRight, Camera } from 'lucide-react';
import { SOCIAL } from '@/lib/siteConfig';
import PageIntro from '@/components/PageIntro';

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const YouTubeIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 23 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" />
  </svg>
);

const VerifiedBadge = () => (
  <svg
    className="h-4 w-4 shrink-0 text-[#0095F6]"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-label="Verified"
  >
    <path d="M12 2.25l2.12 1.54 2.61-.24 1.07 2.4 2.28 1.29-.44 2.58 1.35 2.24-1.78 1.91.09 2.62-2.55.62-1.15 2.36-2.58-.44-2.02 1.67-2.02-1.67-2.58.44-1.15-2.36-2.55-.62.09-2.62-1.78-1.91 1.35-2.24-.44-2.58 2.28-1.29 1.07-2.4 2.61.24L12 2.25zm-1.1 12.92l5.3-5.3-1.42-1.41-3.88 3.88-1.88-1.88-1.41 1.41 3.29 3.3z" />
  </svg>
);

interface GalleryItem {
  id: string;
  imageUrl: string;
  category: string;
  caption: string;
}

interface GalleryClientProps {
  folderItems: GalleryItem[];
  stockItems: GalleryItem[];
}

// Static stock placeholders shown only while both public/images/events/
// and stockItems are empty
const defaultItems: GalleryItem[] = [
  {
    id: 'd1',
    imageUrl: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80',
    category: 'Setups',
    caption: 'Grand Ballroom Wedding Floral Buffet Setup',
  },
  {
    id: 'd2',
    imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
    category: 'Food',
    caption: 'Live Grill Charcoal Seekh Kebabs',
  },
  {
    id: 'd3',
    imageUrl: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80',
    category: 'Food',
    caption: 'Decadent Mini Pastries & Chocolate Fountain',
  },
  {
    id: 'd4',
    imageUrl: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=800&q=80',
    category: 'Live Stations',
    caption: 'Master Chef Preparing Live Alfredo Pasta',
  },
  {
    id: 'd5',
    imageUrl: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80',
    category: 'Team',
    caption: 'Executive Chefs Board Finalizing Banquet Plans',
  },
  {
    id: 'd6',
    imageUrl: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80',
    category: 'Events',
    caption: 'Happy Guests at a Summer Backyard Corporate Event',
  },
  {
    id: 'd7',
    imageUrl: 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=800&q=80',
    category: 'Live Stations',
    caption: 'Colorful Live Cotton Candy Station Spinner',
  },
  {
    id: 'd8',
    imageUrl: 'https://images.unsplash.com/photo-1578849278619-e73505e9610f?auto=format&fit=crop&w=800&q=80',
    category: 'Live Stations',
    caption: 'Theater Popcorn Counter Machine popping live',
  },
];

export default function GalleryClient({ folderItems, stockItems }: GalleryClientProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Real event photos from public/images/events/ take over once any exist;
  // until then the stock photos keep the page from looking empty.
  const allItems = useMemo(
    () => (folderItems.length > 0 ? folderItems : stockItems.length > 0 ? stockItems : defaultItems),
    [folderItems, stockItems]
  );

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextPhoto = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % allItems.length);
    }
  };

  const prevPhoto = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + allItems.length) % allItems.length);
    }
  };

  return (
    <div className="bg-background min-h-screen text-foreground pb-20">
      
      <PageIntro
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Gallery' }]}
        eyebrow="Our past events"
        title={<>Photos from real weddings & <span className="font-serif font-normal italic text-brass">events we catered</span></>}
        description="A look back at the weddings, receptions, house warmings, and corporate celebrations we've catered across Kanyakumari."
      />

      {/* Instagram & YouTube Follow Callout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="relative overflow-hidden rounded-3xl border border-brass/35 bg-gradient-to-br from-[#FAF4E6]/90 via-card to-card p-6 sm:p-10 shadow-xl">
          <span className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-brass/10 blur-3xl" aria-hidden />
          <span className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-carmine/10 blur-3xl" aria-hidden />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Copy & CTAs */}
            <div className="lg:col-span-6 space-y-4 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-carmine/20 bg-carmine/10 px-3.5 py-1.5 text-xs font-bold text-carmine">
                <InstagramIcon className="h-3.5 w-3.5" />
                <span>•</span>
                <YouTubeIcon className="h-3.5 w-3.5" />
                <span>Official Channels</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                See it all live on <span className="italic font-normal text-brass">Instagram &amp; YouTube</span>
              </h2>

              <p className="text-foreground/75 text-sm sm:text-base max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Behind-the-scenes cooking, buffet setups, and real event highlights from across Kanyakumari.
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <a
                  href={SOCIAL.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-xl bg-carmine px-5 py-3 text-xs sm:text-sm font-bold text-bone shadow-md transition-all duration-200 hover:bg-bordeaux hover:-translate-y-0.5"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>Follow @{SOCIAL.instagram.replace(/\/+$/, '').split('/').pop()}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={SOCIAL.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-xl border border-carmine/30 bg-card px-5 py-3 text-xs sm:text-sm font-bold text-foreground shadow-sm transition-all duration-200 hover:border-carmine hover:bg-carmine hover:text-bone hover:-translate-y-0.5"
                >
                  <YouTubeIcon className="h-4 w-4 text-carmine transition-colors group-hover:text-bone" />
                  <span>Subscribe {SOCIAL.youtube.replace(/\/+$/, '').split('/').pop()}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            {/* Right: Mini Instagram & YouTube Profile Cards */}
            <div className="lg:col-span-6 space-y-3">
              <a
                href={SOCIAL.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl border border-border/80 bg-card/90 p-4 sm:p-5 shadow-md transition-all duration-200 hover:border-brass/60 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-brass/40 bg-background p-1">
                      <Image
                        src="/logo.png"
                        alt="DD Cookers Instagram profile"
                        fill
                        sizes="48px"
                        className="object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 text-sm sm:text-base font-bold text-foreground">
                        <span className="truncate">
                          @{SOCIAL.instagram.replace(/\/+$/, '').split('/').pop()}
                        </span>
                        <VerifiedBadge />
                      </p>
                      <p className="truncate text-xs text-foreground/65">
                        DD Cookers · Kanyakumari
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-brass/40 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brass group-hover:bg-brass group-hover:text-cacao transition-colors">
                    <InstagramIcon className="h-3 w-3" />
                    <span>Instagram</span>
                  </span>
                </div>
              </a>

              <a
                href={SOCIAL.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl border border-border/80 bg-card/90 p-4 sm:p-5 shadow-md transition-all duration-200 hover:border-brass/60 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-brass/40 bg-background p-1">
                      <Image
                        src="/logo.png"
                        alt="DD Cookers YouTube channel"
                        fill
                        sizes="48px"
                        className="object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 text-sm sm:text-base font-bold text-foreground">
                        <span className="truncate">
                          {SOCIAL.youtube.replace(/\/+$/, '').split('/').pop()}
                        </span>
                        <VerifiedBadge />
                      </p>
                      <p className="truncate text-xs text-foreground/65">
                        DD Cookers · Event Videos &amp; Cooking
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-carmine/30 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-carmine group-hover:bg-carmine group-hover:text-bone transition-colors">
                    <YouTubeIcon className="h-3.5 w-3.5" />
                    <span>YouTube</span>
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {allItems.length === 0 ? (
          <div className="text-center py-24 bg-card border border-border rounded-3xl text-foreground/70">
            <ImageIcon className="mx-auto h-12 w-12 text-foreground/20 mb-4" />
            <p className="font-semibold text-lg">No photos found in this album.</p>
          </div>
        ) : (
          <div
            className={`columns-1 sm:columns-2 gap-6 space-y-6 ${
              allItems.length + 1 <= 3 ? 'lg:columns-3' : 'lg:columns-3 xl:columns-4'
            }`}
          >
            {allItems.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => openLightbox(idx)}
                className="group relative break-inside-avoid rounded-3xl overflow-hidden shadow-md cursor-pointer border border-border hover:border-brass/50 transition-all duration-300 bg-card"
              >
                <Image
                  src={item.imageUrl}
                  alt={item.caption}
                  width={800}
                  height={600}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 384px"
                  /* First card is the LCP candidate — never lazy-load or
                     deprioritise it; the rest stay deferred. */
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  fetchPriority={idx === 0 ? 'high' : undefined}
                  className="w-full h-auto block object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#240808] via-[#240808]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-5 text-bone">
                  <span className="bg-carmine text-bone text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full self-start mb-2 shadow">
                    {item.category}
                  </span>
                  <p className="font-semibold text-sm leading-snug">{item.caption}</p>
                </div>
              </div>
            ))}

            {/* Updated Soon card for upcoming event photos */}
            <div className="break-inside-avoid rounded-3xl border border-dashed border-brass/50 bg-gradient-to-br from-[#FAF4E6]/80 via-card to-card p-8 flex flex-col items-center justify-center text-center min-h-[260px] space-y-3 shadow-sm">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-carmine/10 text-carmine border border-carmine/20">
                <Camera className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="text-[10px] font-black uppercase tracking-widest text-brass bg-brass/10 border border-brass/30 px-3 py-1 rounded-full">
                Updated Soon
              </span>
              <h3 className="font-serif text-xl font-bold text-foreground">
                More Event Photos Coming Soon
              </h3>
              <p className="text-xs text-foreground/70 leading-relaxed max-w-xs">
                More photos from our recent weddings, receptions, and catering setups will be updated soon.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 px-3 sm:px-6 md:px-12 animate-fade-in select-none">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition cursor-pointer"
            aria-label="Close Lightbox"
          >
            <X className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>

          <button
            onClick={prevPhoto}
            className="absolute left-2 sm:left-4 md:left-8 z-20 p-2.5 sm:p-3 rounded-full bg-white/15 hover:bg-white/25 text-white transition cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>

          <div className="w-full max-w-5xl max-h-[85vh] flex flex-col items-center justify-center space-y-4">
            <div className="relative w-full h-[55vh] sm:h-[65vh] lg:h-[75vh] max-w-5xl">
              <Image
                src={allItems[lightboxIndex].imageUrl}
                alt={allItems[lightboxIndex].caption}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="100vw"
                className="object-contain rounded-lg shadow-2xl"
              />
            </div>
            <div className="text-center text-white max-w-lg px-4">
              <span className="text-brass text-xs font-bold uppercase tracking-wider block mb-1">
                {allItems[lightboxIndex].category}
              </span>
              <p className="text-sm sm:text-base font-medium leading-relaxed">
                {allItems[lightboxIndex].caption}
              </p>
            </div>
          </div>

          <button
            onClick={nextPhoto}
            className="absolute right-2 sm:right-4 md:right-8 z-20 p-2.5 sm:p-3 rounded-full bg-white/15 hover:bg-white/25 text-white transition cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/60 text-xs font-bold font-mono">
            {lightboxIndex + 1} / {allItems.length}
          </div>
        </div>
      )}

    </div>
  );
}
