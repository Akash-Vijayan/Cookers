'use client';

import React, { useState } from 'react';
import { Send, AlertCircle, CheckCircle2 } from 'lucide-react';

// WhatsApp business number (digits only, country code included)
const WHATSAPP_NUMBER = '918508404151';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [waUrl, setWaUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setLoading(true);

    // No backend: the message opens in WhatsApp, prefilled, so it reaches
    // us directly from the visitor's own device.
    const text = [
      'Hi DD Cookers! I visited your website and would like to request a free catering estimate.',
      '',
      'Contact Details',
      `Name: ${name}`,
      `Contact: ${email}`,
      '',
      'Event Details',
      message,
      '',
      'Looking forward to your quotation. Thank you!',
    ].join('\n');
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    setWaUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');

    setLoading(false);
    setSuccess(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="bg-card border border-border p-8 rounded-3xl shadow-xl space-y-6">
      <h3 className="text-xl font-bold text-foreground">Send Us a Direct Message</h3>

      {success && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-2xl space-y-2 text-xs font-semibold">
          <div className="flex items-center space-x-3">
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            <span>Thank you! WhatsApp has opened with your message — press Send to share it with us. We will contact you soon.</span>
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-emerald-500 hover:text-emerald-600"
          >
            Open WhatsApp again
          </a>
        </div>
      )}

      {error && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/30 text-rose-400 rounded-2xl flex items-center space-x-3 text-xs font-semibold">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-foreground/75 block">
            Your Name
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
            className="w-full bg-input-bg/90 border border-border/80 focus:border-carmine focus:ring-1 focus:ring-carmine text-xs text-foreground placeholder:text-muted-foreground/40 px-4 py-3 rounded-xl outline-none transition"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-foreground/75 block">
            Email / Contact No.
          </label>
          <input
            type="text"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="e.g. you@example.com / +91 98765 43210"
            className="w-full bg-input-bg/90 border border-border/80 focus:border-carmine focus:ring-1 focus:ring-carmine text-xs text-foreground placeholder:text-muted-foreground/40 px-4 py-3 rounded-xl outline-none transition"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-foreground/75 block">
            Event Requirement & Message
          </label>
          <textarea
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your event date, location, guest count, and menu preferences..."
            className="w-full bg-input-bg/90 border border-border/80 focus:border-carmine focus:ring-1 focus:ring-carmine text-xs text-foreground placeholder:text-muted-foreground/40 px-4 py-3 rounded-xl outline-none transition resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 bg-carmine hover:bg-bordeaux text-white font-medium text-sm transition duration-300 cursor-pointer flex items-center justify-center space-x-2 rounded-xl"
        >
          <Send className="h-4 w-4" />
          <span>{loading ? 'Sending message...' : 'Send message'}</span>
        </button>
      </form>
    </div>
  );
}
