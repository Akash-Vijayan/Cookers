'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useQuote } from '@/context/QuoteContext';
import { Menu, X, Phone, MessageSquare, MapPin, Clock } from 'lucide-react';

export default function Navbar() {
  const { openQuote } = useQuote();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Menu', href: '/menu' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact Us', href: '/contact' },
  ];

  const isActive = (path: string) => {
    return pathname.startsWith(path);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      
      {/* 1. Slim Top Bar */}
      <div className="hidden lg:block border-b border-white/10 bg-cacao py-1.5 text-xs text-bone/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Left: Contact Info */}
          <div className="flex items-center space-x-6">
            <a href="tel:+918508404151" className="flex items-center space-x-2 font-semibold hover:text-white">
              <Phone className="h-3.5 w-3.5 text-primary" />
              <span>+91 85084 04151</span>
            </a>
            <a href="https://wa.me/918508404151?text=Hi%20DD%20Cookers!%20I%20visited%20your%20website%20and%20would%20like%20to%20request%20a%20free%20catering%20estimate." className="flex items-center space-x-2 font-semibold hover:text-white">
              <MessageSquare className="h-3.5 w-3.5 text-primary" />
              <span>WhatsApp Us</span>
            </a>
          </div>
          
          {/* Right: Location & Operating Hours */}
          <div className="hidden md:flex items-center space-x-6 font-medium text-bone/65">
            <span className="flex items-center space-x-1.5">
              <MapPin className="h-3.5 w-3.5 text-primary/70" />
              <span>Yezhusattupathu, Kanyakumari</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <Clock className="h-3.5 w-3.5 text-primary/70" />
              <span>09:00 AM - 10:00 PM</span>
            </span>
          </div>
        </div>
      </div>
 
      {/* 2. Main Navigation Bar */}
      <div
          className={`border-b border-border/80 bg-card/95 backdrop-blur-md transition-all duration-200 ${
          isScrolled ? 'py-1 shadow-md' : 'py-1.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14">
            
            {/* Logo on Left */}
            <Link href="/" className="flex items-center space-x-2.5 sm:space-x-3 group">
              <div className="relative h-10 w-12 sm:h-12 sm:w-14 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/logo.png"
                  alt="DD Cookers Logo"
                  width={56}
                  height={48}
                  className="h-full w-auto object-contain"
                  priority
                />
              </div>
                <span className="flex flex-col leading-none">
                  <span className="text-lg font-bold uppercase font-playfair text-foreground transition-colors group-hover:text-brass sm:text-xl">
                    DD Cookers
                  </span>
                  <span className="mt-1 text-[10px] font-medium tracking-[0.18em] uppercase text-brass">
                    Since 2010
                  </span>
                </span>
            </Link>
 
            {/* Navigation Links (Centered) */}
            <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">
              {navLinks.map((link) => (
                <div key={link.name} className="relative group">
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? 'page' : undefined}
                    className={`relative py-2 text-xs font-semibold transition-colors ${
                      isActive(link.href)
                        ? 'text-brass'
                        : 'text-foreground/80 hover:text-brass after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-carmine after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100'
                    }`}
                  >
                    {link.name}
                    {isActive(link.href) && (
                      <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-carmine" />
                    )}
                  </Link>
                </div>
              ))}
            </nav>
 
            {/* CTA Button on Right */}
            <div className="hidden items-center gap-4 lg:flex">
              <button
                onClick={openQuote}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-carmine px-4 text-sm font-semibold text-bone transition-all duration-200 hover:-translate-y-0.5 hover:bg-bordeaux hover:shadow-md active:translate-y-0"
              >
                <MessageSquare aria-hidden="true" className="h-4 w-4" />
                Request a booking
              </button>
            </div>
 
            {/* Mobile CTA + hamburger menu button */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={openQuote}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-carmine px-3 text-xs font-semibold text-bone transition-all duration-200 hover:-translate-y-0.5 hover:bg-bordeaux hover:shadow-md active:translate-y-0"
              >
                <MessageSquare aria-hidden="true" className="h-4 w-4" />
                <span className="hidden min-[360px]:inline">Booking</span>
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-border text-foreground hover:bg-background"
                aria-label="Toggle navigation menu"
                aria-expanded={isOpen}
                aria-controls="mobile-navigation"
              >
                {isOpen ? <X className="h-5 w-5 text-brass" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
 
          </div>
        </div>
      </div>
 
      {/* Mobile menu backdrop & drawer */}
      {isOpen && (
        <>
          <div
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 top-[69px] lg:top-[98px] bg-black/40 backdrop-blur-xs z-40 lg:hidden animate-fade-in"
          />
          <div id="mobile-navigation" className="absolute left-0 z-45 w-full border-b border-border bg-card shadow-lg lg:hidden animate-fade-in">
            <div className="px-5 pt-3 pb-6 space-y-2">
              {navLinks.map((link) => (
                <div key={link.name}>
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    aria-current={isActive(link.href) ? 'page' : undefined}
                    className={`flex min-h-11 items-center justify-between rounded-md px-4 py-3 text-sm font-semibold transition-colors ${
                      isActive(link.href)
                        ? 'text-brass bg-brass/10 border-l-4 border-brass font-extrabold'
                        : 'hover:bg-foreground/5 text-foreground/80'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive(link.href) && <span className="h-2 w-2 rounded-full bg-brass" />}
                  </Link>
                </div>
              ))}
              <hr className="border-border/60 my-3" />
              <div className="space-y-2.5 pt-1">
                <a
                  href="tel:+918508404151"
                  className="flex items-center justify-center space-x-2 py-3 border border-border rounded-xl text-sm font-medium text-foreground hover:bg-foreground/5 min-h-[44px] transition-colors"
                >
                  <Phone className="h-4 w-4 text-brass" />
                  <span>+91 85084 04151</span>
                </a>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    openQuote();
                  }}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-3.5 bg-carmine text-white rounded-xl font-medium text-sm cursor-pointer min-h-[44px] hover:brightness-105 transition-all"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Request instant booking</span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}

    </header>
  );
}
