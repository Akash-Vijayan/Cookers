'use client';

import React, { useEffect, useSyncExternalStore, useState } from 'react';
import Link from 'next/link';
import { Users, MapPin, ArrowRight, ArrowLeft, Send, CheckCircle2, IndianRupee, Sparkles } from 'lucide-react';
import { formatDateLong, formatTime12 } from '@/lib/formatDate';

// WhatsApp business number (digits only, country code included)
const WHATSAPP_NUMBER = '918508404151';

interface Package {
  id: string;
  name: string;
  price: number;
  guestCapacity: number;
}

interface Service {
  id: string;
  name: string;
  basePrice: number;
  category: string;
}

interface BookingWizardProps {
  packages: Package[];
  services: Service[];
}

// URL query params are read through an external store (useSyncExternalStore)
// instead of useSearchParams — the latter would force this whole wizard out
// of the static HTML (the h1 would only paint after hydration, wrecking LCP).
// The server snapshot is '' so the prerendered markup matches; React then
// re-renders with the real params right after hydration, no effect needed.
const subscribeToSearch = (onStoreChange: () => void) => {
  window.addEventListener('popstate', onStoreChange);
  return () => window.removeEventListener('popstate', onStoreChange);
};
const getSearchSnapshot = () => window.location.search;
const getServerSearchSnapshot = () => '';

export default function BookingWizard({ packages, services }: BookingWizardProps) {
  const search = useSyncExternalStore(subscribeToSearch, getSearchSnapshot, getServerSearchSnapshot);
  const urlParams = new URLSearchParams(search);
  const urlPackageId = urlParams.get('packageId') || '';
  const urlEventType = urlParams.get('eventType') || '';

  // User choices override the URL deep link (null = "not chosen yet").
  const [stepChoice, setStepChoice] = useState<number | null>(null);
  const step = stepChoice ?? (urlPackageId ? 2 : 1);

  // Form Fields
  const [eventTypeChoice, setEventTypeChoice] = useState<string | null>(null);
  const eventType = eventTypeChoice ?? (urlEventType || 'Wedding Catering');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('18:00');
  const [venue, setVenue] = useState('');
  const [guestCount, setGuestCount] = useState(50);
  const [packageChoice, setPackageChoice] = useState<string | null>(null);
  const packageId = packageChoice ?? urlPackageId;
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [specialRequests, setSpecialRequests] = useState('');

  // "Today" for the date picker's min attribute. `new Date()` may not run
  // while prerendering a Client Component (build error), so it's read
  // post-hydration via a timeout callback — same pattern as CopyrightYear.
  const [minDate, setMinDate] = useState('');
  useEffect(() => {
    const t = setTimeout(() => setMinDate(new Date().toISOString().split('T')[0]), 0);
    return () => clearTimeout(t);
  }, []);

  // Guest contact details
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');

  // Submit states
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [waUrl, setWaUrl] = useState('');

  // Pricing calculations
  const selectedPkg = packages.find((p) => p.id === packageId);
  const pricePerGuest = selectedPkg ? selectedPkg.price : 250; // Fallback plate price for custom selection
  const cateringBasePrice = pricePerGuest * guestCount;

  // Addon prices
  const addonsCost = selectedAddons.reduce((sum, name) => {
    const svc = services.find((s) => s.name === name);
    return sum + (svc ? svc.basePrice : 0);
  }, 0);

  const estimatedTotal = cateringBasePrice + addonsCost;

  // Handlers
  const handleAddonToggle = (name: string) => {
    setSelectedAddons((prev) =>
      prev.includes(name) ? prev.filter((a) => a !== name) : [...prev, name]
    );
  };

  const handleNext = () => {
    if (step === 1 && (!date || !venue)) {
      setError('Please fill in event date and venue location.');
      return;
    }
    setError('');
    setStepChoice(step + 1);
  };

  const handlePrev = () => {
    setError('');
    setStepChoice(step - 1);
  };

  const handleSubmit = () => {
    setError('');

    if (!customerName.trim() || !customerPhone.trim()) {
      setError('Please enter your name and phone number so we can confirm the booking.');
      return;
    }

    // No backend: the booking request opens in WhatsApp, prefilled, so it
    // reaches our team directly from the visitor's own device.
    setLoading(true);
    const lines = [
      'Hi DD Cookers! I visited your website and would like to request a free catering estimate.',
      '',
      'Contact Details',
      `Name: ${customerName.trim()}`,
      `Phone: ${customerPhone.trim()}`,
      ...(customerEmail.trim() ? [`Email: ${customerEmail.trim()}`] : []),
      '',
      'Event Details',
      `Event: ${eventType}`,
      `Guests: ${guestCount}`,
      `Venue: ${venue}`,
      `Date: ${formatDateLong(date)}, ${formatTime12(time)}`,
      selectedPkg
        ? `Package: ${selectedPkg.name} (₹${selectedPkg.price} per plate)`
        : 'Package: Custom',
      `Estimated total: ₹${estimatedTotal.toLocaleString('en-IN')}`,
      ...(selectedAddons.length > 0 ? [`Add-ons: ${selectedAddons.join(', ')}`] : []),
      ...(specialRequests.trim() ? [`Notes: ${specialRequests.trim()}`] : []),
      '',
      'Looking forward to your quotation. Thank you!',
    ].join('\n');
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`;
    setWaUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
    setLoading(false);
    setSuccess(true);
  };

  const eventOptions = [
    'Wedding Catering',
    'Corporate Dinner',
    'Birthday Bash',
    'Live Station Event',
    'Private Backyard Grill',
    'Social Party / Gathering',
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-16 w-full">
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-extrabold text-foreground/70 mb-8 text-left">
        <Link href="/" className="hover:text-brass transition">Home</Link>
        <span className="text-brass/30">&bull;</span>
        <span className="text-brass">Booking</span>
      </div>
      
      {/* Progress Header */}
      <div className="text-center mb-12 space-y-3 w-full flex flex-col items-center">
        <span className="text-brass text-xs uppercase font-extrabold tracking-wider block">Book Online</span>
        <h1 className="text-3xl md:text-4xl font-black tracking-tight text-foreground">
          Plan Your Event <span className="font-serif italic text-brass">Catering</span>
        </h1>
        
        {/* Step dots */}
        <div className="flex justify-center items-center space-x-3 pt-4">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center">
              <div
                className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                  step >= s ? 'bg-carmine text-bone shadow-md' : 'bg-foreground/10 text-foreground/70'
                }`}
              >
                {s}
              </div>
              {s < 4 && (
                <div
                  className={`h-0.5 w-10 sm:w-16 mx-1 transition-all ${
                    step > s ? 'bg-carmine' : 'bg-foreground/10'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main Container */}
      <div className="bg-card border border-border p-5 sm:p-6 md:p-10 rounded-3xl shadow-xl grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
        
        {/* Wizard Form Side */}
        <div className="lg:col-span-2 space-y-6">
          {error && (
            <div className="bg-carmine/15 text-carmine p-4 rounded-xl text-xs font-semibold border border-carmine/30">
              {error}
            </div>
          )}

          {success ? (
            <div className="text-center py-16 space-y-4">
              <div className="inline-flex bg-brass/15 p-5 rounded-full text-brass">
                <CheckCircle2 className="h-12 w-12" />
              </div>
              <h2 className="font-bold text-2xl text-foreground">Your booking request is ready!</h2>
              <p className="text-sm text-foreground/70 max-w-sm mx-auto">
                Thank you, {customerName.split(' ')[0]}! WhatsApp has opened with your booking details — press Send and our team will call you on {customerPhone} within 24 hours to confirm.
              </p>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-brass hover:text-carmine transition"
              >
                Open WhatsApp again
              </a>
              <Link
                href="/"
                className="inline-flex items-center space-x-2 px-6 py-3 bg-carmine hover:bg-carmine/90 text-bone rounded-xl font-medium text-sm transition"
              >
                <span>Back to home</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <>
              {/* STEP 1: EVENT DETAILS */}
              {step === 1 && (
                <div className="space-y-5">
                  <h2 className="font-extrabold text-lg flex items-center space-x-2 text-foreground">
                    <Sparkles className="h-5 w-5 text-brass shrink-0" />
                    <span>Step 1: About Your Event</span>
                  </h2>

                  <div>
                    <label htmlFor="bw-event-type" className="block text-xs font-bold uppercase text-brass tracking-wider mb-2">Event Type</label>
                    <select
                      id="bw-event-type"
                      value={eventType}
                      onChange={(e) => setEventTypeChoice(e.target.value)}
                      className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:outline-none focus:border-carmine focus:ring-1 focus:ring-carmine/30 text-sm text-foreground"
                    >
                      {eventOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-card text-foreground">{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="bw-event-date" className="block text-xs font-bold uppercase text-brass tracking-wider mb-2">Event Date</label>
                      <input
                        id="bw-event-date"
                        type="date"
                        required
                        value={date}
                        min={minDate || undefined}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:outline-none focus:border-carmine focus:ring-1 focus:ring-carmine/30 text-sm text-foreground"
                      />
                    </div>
                    <div>
                      <label htmlFor="bw-setup-time" className="block text-xs font-bold uppercase text-brass tracking-wider mb-2">Setup Time</label>
                      <input
                        id="bw-setup-time"
                        type="time"
                        required
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:outline-none focus:border-carmine focus:ring-1 focus:ring-carmine/30 text-sm text-foreground"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="bw-venue" className="block text-xs font-bold uppercase text-brass tracking-wider mb-2">Venue Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-brass/50" />
                      <input
                        id="bw-venue"
                        type="text"
                        required
                        value={venue}
                        onChange={(e) => setVenue(e.target.value)}
                        placeholder="e.g. Grand Banquet Hall, Nagercoil"
                        className="w-full pl-10 pr-4 py-3 bg-card border border-border rounded-xl focus:outline-none focus:border-carmine focus:ring-1 focus:ring-carmine/30 text-sm text-foreground placeholder:text-foreground/40"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: GUEST CAPACITY & MENU PLAN */}
              {step === 2 && (
                <div className="space-y-5">
                  <h2 className="font-extrabold text-lg flex items-center space-x-2 text-foreground">
                    <Users className="h-5 w-5 text-brass shrink-0" />
                    <span>Step 2: Guests &amp; Menu Plan</span>
                  </h2>

                  <div>
                    <label htmlFor="bw-guest-count" className="block text-xs font-bold uppercase text-brass tracking-wider mb-2">Guest Count ({guestCount} Persons)</label>
                    <input
                      id="bw-guest-count"
                      type="range"
                      min={10}
                      max={500}
                      step={5}
                      value={guestCount}
                      onChange={(e) => setGuestCount(parseInt(e.target.value, 10))}
                      className="w-full h-2 bg-card border border-border rounded-lg appearance-none cursor-pointer accent-[#B32E33]"
                    />
                    <div className="flex justify-between text-xs text-foreground/70 mt-1.5 font-medium">
                      <span>Min: 10</span>
                      <span className="text-brass font-bold">Selected: {guestCount} Guests</span>
                      <span>Max: 500</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-brass tracking-wider mb-2.5">Choose Package</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {packages.map((pkg) => (
                        <div
                          key={pkg.id}
                          onClick={() => setPackageChoice(pkg.id)}
                          className={`p-4 border rounded-2xl cursor-pointer hover:border-brass/50 transition-all ${
                            packageId === pkg.id
                              ? 'border-carmine bg-carmine/10 ring-1 ring-carmine/25'
                              : 'border-border bg-card'
                          }`}
                        >
                          <p className="font-bold text-sm text-foreground">{pkg.name}</p>
                          <p className="text-xs text-brass mt-1 font-medium">Plate Price: ₹{pkg.price}/guest</p>
                        </div>
                      ))}
                      <div
                        onClick={() => setPackageChoice('')}
                        className={`p-4 border rounded-2xl cursor-pointer hover:border-brass/50 transition-all ${
                          packageId === ''
                            ? 'border-carmine bg-carmine/10 ring-1 ring-carmine/25'
                            : 'border-border bg-card'
                        }`}
                      >
                        <p className="font-bold text-sm text-foreground">Custom Plan</p>
                        <p className="text-xs text-brass mt-1 font-medium">Max plate price: ₹250/guest</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: OPTIONAL ADDONS & SERVICES */}
              {step === 3 && (
                <div className="space-y-5">
                  <h2 className="font-extrabold text-lg flex items-center space-x-2 text-foreground">
                    <Sparkles className="h-5 w-5 text-brass shrink-0" />
                    <span>Step 3: Optional Add-ons</span>
                  </h2>

                  <div>
                    <label className="block text-xs font-bold uppercase text-brass tracking-wider mb-3">Live counters & extras</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {services
                        .filter((s) => s.category.toLowerCase() !== 'catering')
                        .map((svc) => (
                          <div
                            key={svc.id}
                            onClick={() => handleAddonToggle(svc.name)}
                            className={`p-4 border rounded-2xl cursor-pointer transition-all flex justify-between items-center ${
                              selectedAddons.includes(svc.name)
                                ? 'border-brass bg-brass/10 ring-1 ring-brass/25'
                                : 'border-border bg-card'
                            }`}
                          >
                            <div>
                              <p className="font-bold text-xs text-foreground">{svc.name}</p>
                              <p className="text-xs text-brass mt-0.5 font-medium">Flat Price: ₹{svc.basePrice.toLocaleString()}</p>
                            </div>
                            <div
                              className={`h-5 w-5 border rounded-md flex items-center justify-center shrink-0 ${
                                selectedAddons.includes(svc.name)
                                  ? 'bg-carmine border-carmine text-bone'
                                  : 'border-border bg-card'
                              }`}
                            >
                              {selectedAddons.includes(svc.name) && <span className="text-[10px] font-black">✓</span>}
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="bw-special-requests" className="block text-xs font-bold uppercase text-brass tracking-wider mb-2">Special Food Requests</label>
                    <textarea
                      id="bw-special-requests"
                      rows={3}
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="e.g. Jain preparations, separate vegan sections, setup timing restrictions..."
                      className="w-full px-4 py-2.5 bg-card border border-border rounded-xl focus:border-carmine focus:ring-1 focus:ring-carmine/30 focus:outline-none text-xs text-foreground placeholder:text-foreground/40 resize-none"
                    />
                  </div>
                </div>
              )}

              {/* STEP 4: SUMMARY & CONFIRM */}
              {step === 4 && (
                <div className="space-y-5">
                  <h2 className="font-bold text-lg flex items-center space-x-2 text-foreground">
                    <Send className="h-5 w-5 text-brass shrink-0" />
                    <span>Step 4: Contact &amp; Final Summary</span>
                  </h2>

                  {/* Guest contact details — no account needed */}
                  <div className="bg-background/60 border border-border/60 rounded-2xl p-4 space-y-4">
                    <p className="text-xs text-foreground/70">
                      How should we reach you? No account required — we&apos;ll call to confirm.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="bw-name" className="block text-xs font-medium text-foreground/75 mb-2">Full name *</label>
                        <input
                          id="bw-name"
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Enter your full name"
                          className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:outline-none focus:border-carmine focus:ring-1 focus:ring-carmine/30 text-sm text-foreground placeholder:text-foreground/40"
                        />
                      </div>
                      <div>
                        <label htmlFor="bw-phone" className="block text-xs font-medium text-foreground/75 mb-2">Phone number *</label>
                        <input
                          id="bw-phone"
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="e.g. 98765 43210"
                          className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:outline-none focus:border-carmine focus:ring-1 focus:ring-carmine/30 text-sm text-foreground placeholder:text-foreground/40"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="bw-email" className="block text-xs font-medium text-foreground/75 mb-2">Email (optional)</label>
                      <input
                          id="bw-email"
                          type="email"
                          value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="e.g. you@example.com"
                        className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:outline-none focus:border-carmine focus:ring-1 focus:ring-carmine/30 text-sm text-foreground placeholder:text-foreground/40"
                      />
                    </div>
                  </div>

                  <div className="border border-border p-4.5 rounded-2xl bg-card space-y-3.5 text-xs">
                    <div className="flex justify-between border-b border-border/80 pb-2">
                      <span className="text-foreground/70 font-bold uppercase">Catering Style:</span>
                      <span className="font-bold text-foreground">{eventType}</span>
                    </div>
                    <div className="flex justify-between border-b border-border/80 pb-2">
                      <span className="text-foreground/70 font-bold uppercase">Event Schedule:</span>
                      <span className="font-bold text-foreground">{date} @ {time}</span>
                    </div>
                    <div className="flex justify-between border-b border-border/80 pb-2">
                      <span className="text-foreground/70 font-bold uppercase">Venue:</span>
                      <span className="font-bold text-foreground truncate max-w-[180px]">{venue}</span>
                    </div>
                    <div className="flex justify-between border-b border-border/80 pb-2">
                      <span className="text-foreground/70 font-bold uppercase">Guest Count:</span>
                      <span className="font-bold text-foreground">{guestCount} Persons</span>
                    </div>
                    <div className="flex justify-between border-b border-border/80 pb-2">
                      <span className="text-foreground/70 font-bold uppercase">Package Choice:</span>
                      <span className="font-bold text-brass">{selectedPkg ? selectedPkg.name : 'Custom Selection'}</span>
                    </div>
                    {selectedAddons.length > 0 && (
                      <div className="flex justify-between border-b border-border/80 pb-2">
                        <span className="text-foreground/70 font-bold uppercase">Selected Extras:</span>
                        <span className="font-bold text-brass text-right truncate max-w-[180px]">{selectedAddons.join(', ')}</span>
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-foreground/70 leading-relaxed italic">
                    By submitting, you agree to our event terms. The estimated price is shown on the side. Our chef team will check the items and confirm everything with you.
                  </p>
                </div>
              )}

              {/* Navigation buttons */}
              <div className="flex justify-between items-center pt-6 border-t border-border mt-8">
                {step > 1 ? (
                  <button
                    onClick={handlePrev}
                    className="flex items-center space-x-1.5 px-5 py-3 border border-border hover:bg-foreground/5 rounded-xl font-bold text-xs transition cursor-pointer"
                  >
                    <ArrowLeft className="h-4.5 w-4.5" />
                    <span>Back</span>
                  </button>
                ) : (
                  <div />
                )}

                {step < 4 ? (
                  <button
                    onClick={handleNext}
                    className="flex items-center space-x-1.5 px-6 py-3 bg-carmine hover:bg-carmine/90 text-bone rounded-xl font-bold text-xs transition cursor-pointer shadow-md"
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-4.5 w-4.5" />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="flex items-center space-x-1.5 px-6 py-3 bg-gradient-to-r from-[#B32E33] to-[#6E151A] hover:brightness-105 text-bone rounded-xl font-bold text-xs transition disabled:opacity-50 cursor-pointer shadow-md"
                  >
                    <span>{loading ? 'Submitting...' : 'Confirm & Request Booking'}</span>
                    <Send className="h-4 w-4" />
                  </button>
                )}
              </div>
            </>
          )}
        </div>

        {/* Live Calculation Panel */}
        <div className="lg:col-span-1 bg-card border border-border rounded-3xl p-6 space-y-6">
          <div className="flex items-center space-x-2 pb-4 border-b border-border">
            <IndianRupee className="h-5 w-5 text-brass shrink-0" />
            <h2 className="font-extrabold text-base text-foreground">Estimated Cost</h2>
          </div>

          <div className="space-y-4 text-xs">
            <div className="flex items-start justify-between gap-3">
              <span className="text-foreground/70 font-semibold leading-snug min-w-0">{guestCount} Guests x ₹{pricePerGuest}/plate</span>
              <span className="font-bold text-foreground shrink-0">₹{cateringBasePrice.toLocaleString()}</span>
            </div>
            
            {selectedAddons.length > 0 && (
              <div className="space-y-2 pt-2.5 border-t border-border/60">
                <span className="text-foreground/70 font-bold uppercase block mb-1">Extras Subtotal</span>
                {selectedAddons.map((addon) => {
                  const s = services.find((sv) => sv.name === addon);
                  return (
                    <div key={addon} className="flex items-start justify-between gap-3 pl-2 font-medium">
                      <span className="text-foreground/70 leading-snug min-w-0">{addon}</span>
                      <span className="shrink-0">+₹{s ? s.basePrice.toLocaleString() : 0}</span>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="pt-5 border-t border-border flex justify-between items-end">
              <div>
                <span className="text-foreground/70 text-xs font-bold block mb-0.5 uppercase">Estimated Total</span>
                <span className="text-2xl font-black text-brass">₹{estimatedTotal.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
