'use client';

import React, { useState } from 'react';
import { useQuote } from '@/context/QuoteContext';
import { X, Phone, CheckCircle2, MessageSquare, ChevronDown, Calendar, ArrowRight } from 'lucide-react';
import { formatDateLong } from '@/lib/formatDate';

export default function FloatingWidgets() {
  const { isOpen, closeQuote } = useQuote();

  // Form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState('Wedding');
  const [guestCount, setGuestCount] = useState('Less than 100');
  const [date, setDate] = useState('');
  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [waUrl, setWaUrl] = useState('');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // No backend: the request opens WhatsApp, prefilled, so it reaches our
    // team directly from the visitor's own device.
    const text = [
      'Hi DD Cookers! I visited your website and would like to request a free catering estimate.',
      '',
      'Contact Details',
      `Name: ${name}`,
      `Phone: ${phone}`,
      '',
      'Event Details',
      `Event: ${eventType}`,
      `Guests: ${guestCount}`,
      ...(message.trim() ? [`Venue / Details: ${message.trim()}`] : []),
      ...(date ? [`Date: ${formatDateLong(date)}`] : []),
      '',
      'Looking forward to your quotation. Thank you!',
    ].join('\n');
    const url = `https://wa.me/918508404151?text=${encodeURIComponent(text)}`;
    setWaUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');

    setLoading(false);
    setSuccess(true);
    setName('');
    setPhone('');
    setMessage('');
    setDate('');
    setTimeout(() => {
      setSuccess(false);
      closeQuote();
    }, 4000);
  };

  return (
    <>
      {/* FLOATING ACTION BUTTONS — stacked bottom-right so message and call
          stay aligned at the same edge on every screen size */}
      <div className="floating-fab fixed bottom-6 right-6 z-40 flex flex-col items-end gap-4">
        {/* 1. WHATSAPP CHAT BUTTON */}
        <a
          href="https://api.whatsapp.com/send?phone=+918508404151&text=Hi%20DD%20Cookers!%20I%20visited%20your%20website%20and%20would%20like%20to%20request%20a%20free%20catering%20estimate.%0A%0ALooking%20forward%20to%20your%20quotation.%20Thank%20you!"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-primary hover:bg-primary-hover text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center group shadow-primary/30"
          aria-label="Chat on WhatsApp"
        >
          <MessageSquare className="h-6 w-6" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 ease-in-out font-bold text-sm whitespace-nowrap">
            Chat on WhatsApp
          </span>
        </a>

        {/* 2. STICKY CALL BUTTON (mobile only) */}
        <a
          href="tel:+918508404151"
          className="md:hidden bg-primary hover:bg-primary-hover text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center shadow-primary/30"
          aria-label="Call Us"
        >
          <Phone className="h-6 w-6" />
        </a>
      </div>

      {/* 3. POPUP ENQUIRY MODAL */}
      {isOpen && (
        <div 
          onClick={closeQuote}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex justify-end animate-fade-in"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-card border-l border-border w-full max-w-lg h-full p-8 md:p-10 shadow-2xl relative flex flex-col justify-between overflow-y-auto animate-slide-left text-foreground"
          >
            
            <div className="space-y-8">
              {/* Header */}
              <div className="flex justify-between items-start">
                <div className="space-y-1.5">
                  <span className="text-brass text-xs font-medium block">
                    Booking Request
                  </span>
                  <h3 className="font-serif italic text-3xl text-foreground">Create Your Feast</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Tell us about your event in Tirunelveli, and our head chef will call you directly.
                  </p>
                </div>
                <button
                  onClick={closeQuote}
                  className="p-1.5 hover:bg-foreground/10 rounded-full text-foreground/75 transition cursor-pointer"
                  aria-label="Close panel"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {success ? (
                <div className="text-center py-16 space-y-4">
                  <div className="mx-auto inline-flex bg-carmine/15 p-4 rounded-full text-carmine animate-bounce">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <h4 className="font-serif italic text-2xl text-foreground">Request Received</h4>
                  <p className="text-sm text-muted-foreground max-w-xs mx-auto leading-relaxed">
                    WhatsApp has opened with your details — press Send, and we will call you back within 12 hours.
                  </p>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs font-semibold text-brass hover:text-carmine transition"
                  >
                    Open WhatsApp again
                  </a>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6 text-xs font-semibold">
                  {error && (
                    <p className="text-carmine bg-carmine/10 p-2.5 rounded border border-carmine/20">
                      {error}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-medium text-foreground/75 mb-1.5 text-left">Your Name</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full bg-input-bg border border-border focus:border-carmine focus:ring-1 focus:ring-carmine/30 focus:shadow-[0_0_10px_rgba(179,46,51,0.2)] text-xs text-foreground px-4 py-3 outline-none transition rounded-none appearance-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-foreground/75 mb-1.5 text-left">Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Mobile Number"
                        className="w-full bg-input-bg border border-border focus:border-carmine focus:ring-1 focus:ring-carmine/30 focus:shadow-[0_0_10px_rgba(179,46,51,0.2)] text-xs text-foreground px-4 py-3 outline-none transition rounded-none appearance-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-medium text-foreground/75 mb-1.5 text-left">Event Type</label>
                      <div className="relative">
                        <select
                          value={eventType}
                          onChange={(e) => setEventType(e.target.value)}
                          className="w-full bg-input-bg border border-border focus:border-carmine focus:ring-1 focus:ring-carmine/30 focus:shadow-[0_0_10px_rgba(179,46,51,0.2)] text-xs text-foreground pl-4 pr-10 py-3 outline-none transition rounded-none appearance-none cursor-pointer"
                        >
                          <option value="Wedding">Wedding Feast</option>
                          <option value="Birthday">Private Birthday</option>
                          <option value="Corporate">Corporate Banquet</option>
                          <option value="Housewarming">Housewarming Ceremony</option>
                          <option value="Formal Dinner">VIP Formal Dinner</option>
                          <option value="School/College Event">School/College Event</option>
                          <option value="Other">Other Occasions</option>
                        </select>
                        <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-brass pointer-events-none" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-foreground/75 mb-1.5 text-left">Guest Count</label>
                      <div className="relative">
                        <select
                          value={guestCount}
                          onChange={(e) => setGuestCount(e.target.value)}
                          className="w-full bg-input-bg border border-border focus:border-carmine focus:ring-1 focus:ring-carmine/30 focus:shadow-[0_0_10px_rgba(179,46,51,0.2)] text-xs text-foreground pl-4 pr-10 py-3 outline-none transition rounded-none appearance-none cursor-pointer"
                        >
                          <option value="Less than 100">Less than 100 guests</option>
                          <option value="101–300">101–300 guests</option>
                          <option value="301–500">301–500 guests</option>
                          <option value="501–1000">501–1000 guests</option>
                          <option value="Above 1000">Above 1000 guests</option>
                        </select>
                        <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-brass pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-foreground/75 mb-1.5 text-left">Event date (optional)</label>
                    <div className="relative">
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-input-bg border border-border focus:border-carmine focus:ring-1 focus:ring-carmine/30 focus:shadow-[0_0_10px_rgba(179,46,51,0.2)] text-xs text-foreground pl-4 pr-10 py-3 outline-none transition rounded-none relative"
                      />
                      <Calendar className="absolute right-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-brass pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-foreground/75 mb-1.5 text-left">Additional details / venue</label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Venue, food wishes, menu changes you want..."
                      className="w-full bg-input-bg border border-border focus:border-carmine focus:ring-1 focus:ring-carmine/30 focus:shadow-[0_0_10px_rgba(179,46,51,0.2)] text-xs text-foreground px-4 py-3 outline-none transition rounded-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 bg-carmine hover:bg-bordeaux text-white font-medium text-sm transition-colors duration-200 cursor-pointer flex items-center justify-center space-x-2 min-h-[44px] group rounded-xl"
                  >
                    <span>{loading ? 'Sending request...' : 'Send request'}</span>
                    {!loading && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
                  </button>
                </form>
              )}
            </div>

            <div className="pt-6 border-t border-primary/10 text-center">
              <span className="text-xs text-foreground/70 font-medium">
                DD Cookers &bull; Est. 2010 &bull; Tirunelveli
              </span>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
