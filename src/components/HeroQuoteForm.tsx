'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Calendar, ArrowRight, Check } from 'lucide-react';
import { formatDateLong } from '@/lib/formatDate';

// WhatsApp business number (digits only, country code included)
const WHATSAPP_NUMBER = '918508404151';

export default function HeroQuoteForm() {
  const [heroName, setHeroName] = useState('');
  const [heroPhone, setHeroPhone] = useState('');
  const [heroEvent, setHeroEvent] = useState('Wedding');
  const [heroGuests, setHeroGuests] = useState('Less than 100');
  const [heroDate, setHeroDate] = useState('');
  const [heroLocation, setHeroLocation] = useState('');
  const [heroSuccess, setHeroSuccess] = useState(false);
  const [heroLoading, setHeroLoading] = useState(false);
  const [heroWaUrl, setHeroWaUrl] = useState('');

  const handleHeroSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setHeroLoading(true);

    // No backend: the estimate request opens in WhatsApp, prefilled, so it
    // reaches our catering manager directly (also kept out of the console).
    const text = [
      'Hi DD Cookers! I visited your website and would like to request a free catering estimate.',
      '',
      'Contact Details',
      `Name: ${heroName}`,
      `Phone: ${heroPhone}`,
      '',
      'Event Details',
      `Event: ${heroEvent}`,
      `Guests: ${heroGuests}`,
      ...(heroLocation.trim() ? [`Venue: ${heroLocation.trim()}`] : []),
      `Date: ${formatDateLong(heroDate)}`,
      '',
      'Looking forward to your quotation. Thank you!',
    ].join('\n');
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    setHeroWaUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');

    await new Promise((resolve) => setTimeout(resolve, 1000));
    setHeroLoading(false);
    setHeroSuccess(true);
    setHeroName('');
    setHeroPhone('');
    setHeroDate('');
    setHeroLocation('');
    setTimeout(() => setHeroSuccess(false), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Bespoke Catering Estimate Frosted Glassmorphism Card */}
      <div className="relative rounded-xl border border-border bg-card/95 p-4 shadow-xl sm:p-5">
        <div className="space-y-4">
          <div className="border-b border-border/60 pb-3 flex items-center justify-between">
            <span className="block text-left text-sm font-semibold text-foreground">
              Free Catering Estimate
            </span>
            <span className="text-xs font-medium text-foreground/70">
              Fast 2-min calculation
            </span>
          </div>

          {heroSuccess ? (
            <div className="py-8 text-center space-y-3 animate-fade-in">
              <div className="h-12 w-12 bg-emerald-500/15 text-emerald-600 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto">
                <Check className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-foreground font-serif">Your Estimate Is Ready!</h3>
              <p className="text-xs text-muted-foreground max-w-xs mx-auto">
                WhatsApp has opened with your details — press Send, and our catering manager will call you with a free menu estimate.
              </p>
              <a
                href={heroWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs font-semibold text-brass hover:text-primary transition"
              >
                Open WhatsApp to send it now
              </a>
            </div>
          ) : (
            <form onSubmit={handleHeroSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="hero-name" className="block text-left text-xs font-medium text-foreground/75">
                    Your Name
                  </label>
                  <input
                    id="hero-name"
                    type="text"
                    required
                    value={heroName}
                    onChange={(e) => setHeroName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-md border border-border bg-input-bg px-4 py-2 text-sm text-foreground outline-none transition placeholder:text-foreground/45 focus:border-primary focus:ring-2 focus:ring-primary/15"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="hero-phone" className="block text-left text-xs font-medium text-foreground/75">
                    Mobile Number
                  </label>
                  <input
                    id="hero-phone"
                    type="tel"
                    required
                    value={heroPhone}
                    onChange={(e) => setHeroPhone(e.target.value)}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full rounded-md border border-border bg-input-bg px-4 py-2 text-sm text-foreground outline-none transition placeholder:text-foreground/45 focus:border-primary focus:ring-2 focus:ring-primary/15"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="hero-event" className="block text-left text-xs font-medium text-foreground/75">
                    Event Type
                  </label>
                  <div className="relative">
                    <select
                      id="hero-event"
                      value={heroEvent}
                      onChange={(e) => setHeroEvent(e.target.value)}
                      className="w-full cursor-pointer appearance-none rounded-md border border-border bg-input-bg py-2 pl-4 pr-10 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                    >
                      <option value="Birthday">Birthday</option>
                      <option value="Wedding">Wedding</option>
                      <option value="Engagement">Engagement</option>
                      <option value="House Warming">House Warming</option>
                      <option value="Office Event">Office Event</option>
                      <option value="Temple Function">Temple Function</option>
                      <option value="Baby Shower">Baby Shower</option>
                      <option value="Puberty Function">Puberty Function</option>
                      <option value="Anniversary">Anniversary</option>
                      <option value="Family Function">Family Function</option>
                      <option value="Reception">Reception</option>
                      <option value="Memorial Function">Memorial Function</option>
                      <option value="Other Events">Other Events</option>
                    </select>
                    <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-brass pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label htmlFor="hero-guests" className="block text-left text-xs font-medium text-foreground/75">
                    Guest Count
                  </label>
                  <div className="relative">
                    <select
                      id="hero-guests"
                      value={heroGuests}
                      onChange={(e) => setHeroGuests(e.target.value)}
                      className="w-full cursor-pointer appearance-none rounded-md border border-border bg-input-bg py-2 pl-4 pr-10 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                    >
                      <option value="Less than 100">Less than 100</option>
                      <option value="100 - 250">100 - 250</option>
                      <option value="250 - 500">250 - 500</option>
                      <option value="500 - 1000">500 - 1000</option>
                      <option value="1000+">1000+ Guests</option>
                    </select>
                    <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-brass pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="hero-location" className="block text-left text-xs font-medium text-foreground/75">
                    Venue Location
                  </label>
                  <input
                    id="hero-location"
                    type="text"
                    required
                    value={heroLocation}
                    onChange={(e) => setHeroLocation(e.target.value)}
                    placeholder="e.g. Palayamkottai"
                    className="w-full rounded-md border border-border bg-input-bg px-4 py-2 text-sm text-foreground outline-none transition placeholder:text-foreground/45 focus:border-primary focus:ring-2 focus:ring-primary/15"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="hero-date" className="block text-left text-xs font-medium text-foreground/75">
                    Event Date
                  </label>
                  <div className="relative">
                    <input
                      id="hero-date"
                      type="date"
                      required
                      value={heroDate}
                      onChange={(e) => setHeroDate(e.target.value)}
                      className="relative w-full rounded-md border border-border bg-input-bg py-2 pl-4 pr-10 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                    <Calendar className="absolute right-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-brass pointer-events-none" />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={heroLoading}
                className="group mt-2 flex min-h-12 w-full cursor-pointer items-center justify-center space-x-2 rounded-md bg-carmine py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-bordeaux active:scale-[0.99]"
              >
                <span>{heroLoading ? 'Submitting request...' : 'Request a Booking'}</span>
                {!heroLoading && (
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 text-white" />
                )}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Secondary Links below form */}
      <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1">
        <Link
          href="/menu"
          className="inline-flex items-center space-x-2 py-1.5 text-sm font-medium text-brass hover:text-primary transition group"
        >
          <span>Explore our menus</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
        <span className="text-border">•</span>
        <Link
          href="/packages"
          className="inline-flex items-center space-x-2 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition"
        >
          <span>View catering packages</span>
        </Link>
      </div>
    </div>
  );
}
