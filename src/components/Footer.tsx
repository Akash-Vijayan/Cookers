
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import CopyrightYear from '@/components/CopyrightYear';
import { SITE_NAME, SITE_TAGLINE, SOCIAL, CONTACT } from '@/lib/siteConfig';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-cacao pt-14 pb-8 text-bone/80">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        
        {/* Brand & Tagline */}
        <div className="space-y-4">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative h-12 w-14 flex items-center justify-center shrink-0">
              <Image
                src="/logo.png"
                alt="DD Cookers Logo"
                width={56}
                height={48}
                className="h-full w-auto object-contain brightness-110"
              />
            </div>
            <span className="flex flex-col leading-none">
              <span className="text-lg font-bold tracking-wider uppercase font-playfair text-bone group-hover:text-brass transition">
                {SITE_NAME}
              </span>
              <span className="mt-1 text-[10px] font-medium tracking-[0.18em] uppercase text-bone/80">
                Since 2010
              </span>
            </span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-bone/70">
            {SITE_TAGLINE}
          </p>
          {/* Social Icons */}
          <div className="flex space-x-4 pt-2">
            <a
              href={SOCIAL.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-white/15 p-2.5 text-brass transition-all duration-200 hover:-translate-y-0.5 hover:border-brass hover:text-bone hover:shadow-md"
              aria-label="Facebook"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href={SOCIAL.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-white/15 p-2.5 text-brass transition-all duration-200 hover:-translate-y-0.5 hover:border-brass hover:text-bone hover:shadow-md"
              aria-label="Instagram"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-white/15 p-2.5 text-brass transition-all duration-200 hover:-translate-y-0.5 hover:border-brass hover:text-bone hover:shadow-md"
              aria-label="YouTube"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 23 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
                <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" />
              </svg>
            </a>
          </div>
        </div>

        {/* Services Quick Links */}
        <div>
          <h3 className="mb-5 border-l-2 border-brass pl-3 text-xs font-semibold uppercase tracking-wide text-bone">
            Our Catering Services
          </h3>
          <ul className="space-y-1 text-sm font-medium text-bone/75">
            <li>
              <Link href="/services/cooking" className="inline-block py-1.5 hover:text-brass transition duration-200 hover:translate-x-1">
                Traditional Cooking
              </Link>
            </li>
            <li>
              <Link href="/services/catering" className="inline-block py-1.5 hover:text-brass transition duration-200 hover:translate-x-1">
                Catering Services
              </Link>
            </li>
            <li>
              <Link href="/services/stall" className="inline-block py-1.5 hover:text-brass transition duration-200 hover:translate-x-1">
                Live Food Stalls
              </Link>
            </li>
            <li>
              <Link href="/services" className="inline-block py-1.5 hover:text-brass transition duration-200 hover:translate-x-1">
                All Catering Services
              </Link>
            </li>
          </ul>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="mb-5 border-l-2 border-brass pl-3 text-xs font-semibold uppercase tracking-wide text-bone">
            Useful Links
          </h3>
          <ul className="space-y-1 text-sm font-medium text-bone/75">
            <li>
              <Link href="/" className="inline-block py-1.5 hover:text-brass transition-colors duration-200">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="inline-block py-1.5 hover:text-brass transition-colors duration-200">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="inline-block py-1.5 hover:text-brass transition-colors duration-200">
                Event Gallery
              </Link>
            </li>
            <li>
              <Link href="/blog" className="inline-block py-1.5 hover:text-brass transition-colors duration-200">
                Tips &amp; Guides
              </Link>
            </li>
            <li>
              <Link href="/contact" className="inline-block py-1.5 hover:text-brass transition-colors duration-200">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="mb-5 border-l-2 border-brass pl-3 text-xs font-semibold uppercase tracking-wide text-bone">
            Contact Details
          </h3>
          <ul className="space-y-4 text-sm text-bone/80">
            <li className="flex items-start space-x-3">
              <MapPin className="h-5 w-5 text-brass shrink-0 mt-0.5" />
              <span className="text-bone/75 leading-relaxed">
                {CONTACT.address}
              </span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="h-4 w-4 text-brass shrink-0" />
              <a href={CONTACT.phoneHref} className="inline-flex items-center py-1.5 text-bone/75 hover:text-brass transition-colors">
                {CONTACT.phone}
              </a>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="h-4 w-4 text-brass shrink-0" />
              <span className="inline-flex items-center py-1.5 text-bone/75">
                {CONTACT.email}
              </span>
            </li>
            <li className="flex items-center space-x-3 text-bone/75">
              <Clock className="h-4 w-4 text-brass shrink-0" />
              <span>{CONTACT.hours}</span>
            </li>
          </ul>
        </div>

      </div>

      <hr className="border-border/30 max-w-7xl mx-auto my-12" />

      {/* Copyright */}
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 text-sm text-bone/60 sm:px-6 md:flex-row md:items-center lg:px-8">
        <p>&copy; <CopyrightYear /> DD Cookers Catering. All rights reserved.</p>
        {/* pr keeps these links clear of the floating chat/call buttons */}
        <div className="flex space-x-6 pr-14 md:pr-20">
          <Link href="/contact" className="inline-block py-1.5 hover:text-bone">Inquire Now</Link>
          <Link href="/about" className="inline-block py-1.5 hover:text-bone">Our Profile</Link>
        </div>
      </div>
    </footer>
  );
}
