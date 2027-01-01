'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Eye, X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';

interface GalleryImage {
  url: string;
  caption: string;
}

interface GalleryLightboxProps {
  images: GalleryImage[];
  showUpdatedSoon?: boolean;
}

export default function GalleryLightbox({ images, showUpdatedSoon = false }: GalleryLightboxProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const totalCards = images.length + (showUpdatedSoon ? 1 : 0);

  return (
    <>
      {/* Gallery Masonry */}
      <div
        className={`columns-1 sm:columns-2 gap-6 space-y-6 ${
          totalCards <= 3 ? 'lg:columns-3' : 'md:columns-4'
        }`}
      >
        {images.map((img, idx) => (
          <div
            key={idx}
            onClick={() => setLightboxIndex(idx)}
            className="group relative break-inside-avoid rounded-2xl overflow-hidden shadow-md cursor-pointer border border-border hover:border-brass/60 transition duration-300 bg-card"
          >
            <Image
              src={img.url}
              alt={img.caption}
              width={800}
              height={600}
              loading="lazy"
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 384px"
              className="w-full h-auto block object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition flex items-end p-5 text-foreground">
              <div>
                <span className="inline-flex items-center space-x-1 text-xs text-brass font-black mb-1">
                  <Eye className="h-3.5 w-3.5 shrink-0" />
                  <span>Zoom</span>
                </span>
                <p className="font-semibold text-xs leading-snug">{img.caption}</p>
              </div>
            </div>
          </div>
        ))}

        {showUpdatedSoon && (
          <div className="break-inside-avoid rounded-2xl border border-dashed border-brass/50 bg-gradient-to-br from-[#FAF4E6]/80 via-card to-card p-8 flex flex-col items-center justify-center text-center min-h-[240px] space-y-3 shadow-sm">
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
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 px-3 sm:px-6 md:px-12 animate-fade-in select-none">
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition cursor-pointer"
            aria-label="Close Lightbox"
          >
            <X className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>

          <button
            onClick={() =>
              setLightboxIndex((prev) =>
                prev !== null ? (prev - 1 + images.length) % images.length : null
              )
            }
            className="absolute left-2 sm:left-4 md:left-8 z-20 p-2.5 sm:p-3 rounded-full bg-white/15 hover:bg-white/25 text-white transition cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>

          <div className="w-full max-w-5xl max-h-[85vh] flex flex-col items-center justify-center space-y-4">
            <div className="relative w-full h-[55vh] sm:h-[65vh] lg:h-[75vh] max-w-5xl">
              <Image
                src={images[lightboxIndex].url}
                alt={images[lightboxIndex].caption}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="100vw"
                className="object-contain rounded-lg shadow-2xl"
              />
            </div>
            <div className="text-center text-white max-w-lg px-4">
              <span className="text-brass text-xs font-bold uppercase tracking-wider block mb-1">
                Photo Gallery
              </span>
              <p className="text-sm sm:text-base font-medium leading-relaxed">
                {images[lightboxIndex].caption}
              </p>
            </div>
          </div>

          <button
            onClick={() =>
              setLightboxIndex((prev) => (prev !== null ? (prev + 1) % images.length : null))
            }
            className="absolute right-2 sm:right-4 md:right-8 z-20 p-2.5 sm:p-3 rounded-full bg-white/15 hover:bg-white/25 text-white transition cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>
        </div>
      )}
    </>
  );
}
