import type { Metadata, Viewport } from "next";
import { Geist, Fraunces, Noto_Serif_Tamil } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import JsonLd from "@/components/JsonLd";
import { BUSINESS, SITE_URL, absoluteUrl } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  // No early preload: Next emits these as a `Link` response header, which the
  // browser starts fetching at ~5ms — inside the LCP request graph. The build
  // step (scripts/defer-scripts.mjs) serves the @font-face rules from a
  // stylesheet injected just after parse instead, keeping ~110KB of woff2 off
  // the critical path while still swapping in before most interactions.
  preload: false,
});

const fraunces = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
  preload: false,
});

const notoSerifTamil = Noto_Serif_Tamil({
  variable: "--font-noto-serif-tamil",
  subsets: ["tamil"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  // Only used by the home page's Tamil pull-quote, far below the fold.
  // Preloading it on every route added 51.8KB to the LCP request graph.
  preload: false,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "DD Cookers | Best Catering Service & Wedding Caterer in Tirunelveli",
    template: "%s | DD Cookers",
  },
  description:
    "DD Cookers is the premier catering service in Tirunelveli since 2008. We provide delicious, hygienic, and affordable catering for weddings, birthday parties, corporate events, and private family dinners.",
  keywords: [
    "Caterers in Tirunelveli",
    "Best Caterers in Tirunelveli",
    "Catering Services in Tirunelveli",
    "Wedding Caterers in Tirunelveli",
    "Wedding Catering services in Tirunelveli",
    "Corporate Catering",
    "House Warming Catering",
  ],
  authors: [{ name: "DD Cookers Team" }],
  creator: "DD Cookers",
  alternates: {
    canonical: absoluteUrl("/"),
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "DD Cookers | Premium Catering & Events in Tirunelveli",
    description:
      "Premium food, setups, and servers since 2008. Get your custom quote today.",
    url: SITE_URL,
    siteName: "DD Cookers",
    images: [
      {
        url: absoluteUrl("/images/hero-bg.jpg"),
        width: 1024,
        height: 592,
        alt: "DD Cookers catering spread",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DD Cookers | Premium Catering & Events in Tirunelveli",
    description:
      "Premium food, setups, and servers since 2008. Get your custom quote today.",
    images: [absoluteUrl("/images/hero-bg.jpg")],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    // Dedicated small icon files: the raw logo PNGs (67KB each) were being
    // fetched as favicon/touch icons and landed in the LCP request graph.
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@type": "CateringService",
    "@id": `${SITE_URL}/#business`,
    name: BUSINESS.name,
    legalName: BUSINESS.legalName,
    description: BUSINESS.tagline,
    image: BUSINESS.image,
    logo: BUSINESS.logo,
    telephone: BUSINESS.telephone,
    email: BUSINESS.email,
    url: SITE_URL,
    priceRange: BUSINESS.priceRange,
    currenciesAccepted: BUSINESS.currenciesAccepted,
    paymentAccepted: BUSINESS.paymentAccepted,
    foundingDate: BUSINESS.foundingDate,
    address: {
      "@type": "PostalAddress",
      ...BUSINESS.address,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.latitude,
      longitude: BUSINESS.geo.longitude,
    },
    openingHoursSpecification: BUSINESS.openingHoursSpecification,
    areaServed: BUSINESS.areaServed.map((area) => ({
      "@type": "City",
      name: area,
    })),
    sameAs: [
      "https://www.instagram.com/ddcookers",
      "https://www.facebook.com/",
      "https://www.youtube.com/",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Catering Services & Packages",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Wedding Catering",
            serviceType: "Wedding Catering Service",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Corporate Catering",
            serviceType: "Corporate Catering Service",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Live Cooking Counters",
            serviceType: "Live Food Station Catering",
          },
        },
      ],
    },
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${fraunces.variable} ${notoSerifTamil.variable} h-full scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <head>
        <JsonLd data={jsonLd} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
