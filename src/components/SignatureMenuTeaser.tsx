'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface PopularDish {
  name: string;
  details: string;
  image: string;
}

// Popular dishes shown in the home page showcase. Add, remove, or swap items here.
export const POPULAR_DISHES: PopularDish[] = [
  {
    name: 'Nanjil Nadu Aviyal',
    details:
      'A traditional Nagercoil-style delicacy prepared with fresh vegetables, grated coconut, and aromatic local spices, bringing the authentic taste of Nanjil Nadu to every meal.',
    image: '/images/nanjil-nadu-aviyal.jpg',
  },
];

export default function SignatureMenuTeaser() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (POPULAR_DISHES.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % POPULAR_DISHES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const currentDish = POPULAR_DISHES[activeIndex] ?? POPULAR_DISHES[0];
  if (!currentDish) return null;

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + POPULAR_DISHES.length) % POPULAR_DISHES.length);
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % POPULAR_DISHES.length);

  return (
    <div className="space-y-6">
      {/* Featured Dish Card matching diagram: Full Dish Image + bottom-right details box */}
      <div className="relative flex flex-col sm:block w-full rounded-3xl overflow-hidden border border-border shadow-xl bg-card sm:h-[440px] lg:h-[500px] 2xl:h-[560px]">
        <div className="relative aspect-[16/10] w-full sm:aspect-auto sm:h-full">
          <Image
            src={currentDish.image}
            alt={`${currentDish.name} — popular dish from DD Cookers`}
            fill
            loading="lazy"
            sizes="(max-width: 639px) 100vw, (max-width: 1280px) 92vw, 1280px"
            className="object-cover transition-transform duration-700"
          />
        </div>

        {/* Bottom-right overlay box on sm+ (stacked cleanly below photo on mobile) */}
        <div className="sm:absolute sm:bottom-6 sm:right-6 sm:max-w-sm lg:max-w-md z-10 bg-card/95 backdrop-blur-md border-t sm:border border-border/80 sm:rounded-2xl p-5 sm:p-6 sm:shadow-xl">
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-foreground leading-snug">
            {currentDish.name}
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm text-foreground/75 leading-relaxed">
            {currentDish.details}
          </p>
        </div>
      </div>

      {/* Carousel controls when multiple dishes exist */}
      {POPULAR_DISHES.length > 1 && (
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            {POPULAR_DISHES.map((dish, idx) => (
              <button
                key={dish.name}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show ${dish.name}`}
                aria-current={idx === activeIndex}
                className="group flex h-8 items-center justify-center px-1 cursor-pointer"
              >
                <span
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? 'w-8 bg-carmine'
                      : 'w-2 bg-border group-hover:bg-brass'
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous dish"
              className="p-2.5 rounded-xl border border-border bg-card hover:border-brass/60 text-foreground hover:text-brass transition cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next dish"
              className="p-2.5 rounded-xl border border-border bg-card hover:border-brass/60 text-foreground hover:text-brass transition cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
