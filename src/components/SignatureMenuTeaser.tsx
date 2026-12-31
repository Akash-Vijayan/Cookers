'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChefHat, Sparkles, Users, Utensils, CheckCircle2, ArrowRight } from 'lucide-react';

interface MenuPackage {
  id: string;
  category: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  tagline: string;
  startingPrice: string;
  servings: string;
  popularFor: string;
  heroImage: string;
  keyDishes: {
    name: string;
    description: string;
    tag?: string;
  }[];
  highlights: string[];
}

const MENU_PACKAGES: MenuPackage[] = [
  {
    id: 'wedding',
    category: 'wedding',
    tabLabel: 'Royal Wedding Feast',
    title: 'Grand South Indian Wedding Banquet',
    subtitle: 'Elai Sappadu (Traditional Banana Leaf Feast)',
    tagline: 'A full multi-course feast made with 100% traditional recipes',
    startingPrice: '350',
    servings: '100 to 5,000+ Guests',
    popularFor: 'Weddings & Receptions',
    heroImage: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=1000&q=80',
    keyDishes: [
      { name: 'Special Kanyakumari Wheat Halwa', description: 'Made with 100% pure cow ghee & Thamirabarani river water recipe', tag: 'Signature' },
      { name: 'Seeraga Samba Mutton Biryani', description: 'Slow-cooked in a copper pot over a real wood fire', tag: 'Bestseller' },
      { name: 'Traditional Ennai Kathirikai', description: 'Smoky roasted brinjal curry with stone-ground sesame spice', tag: 'Traditional' },
      { name: 'Traditional Avial', description: 'Mixed vegetables in a mild coconut & yogurt gravy, a banana leaf feast classic', tag: 'Home Style' },
      { name: 'Elaneer Payasam & Jigarthanda', description: 'Chilled tender coconut dessert & cool milk drink', tag: 'Chef Special' }
    ],
    highlights: [
      'Traditional Banana Leaf (Elai) Setup & Service',
      '50+ Uniformed Servers',
      'Unlimited Refills & Traditional Welcome Drinks',
      'Table Clean-Up & Eco-Friendly Waste Disposal'
    ]
  },
  {
    id: 'corporate',
    category: 'corporate',
    tabLabel: 'Corporate Banquet',
    title: 'Executive Corporate & Conference Buffet',
    subtitle: 'Modern Dining With Many Food Types',
    tagline: 'On time, hygienic, and neatly presented for company events',
    startingPrice: '450',
    servings: '50 to 2,000+ Guests',
    popularFor: 'Company Meetings, Product Launches & Events',
    heroImage: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1000&q=80',
    keyDishes: [
      { name: 'Butter Chicken & Paneer Tikka Masala', description: 'Rich creamy gravy prepared with fresh cream & spices', tag: 'North Special' },
      { name: 'Ghee Rice & Naan Spread', description: 'Fragrant basmati rice garnished with fried cashews & herbs', tag: 'Popular' },
      { name: 'Live Grill & Kebab Counter', description: 'Sizzling hot paneer, chicken, and fish skewers grilled live', tag: 'Live Station' },
      { name: 'Fresh Fruit Platter & Mousse', description: 'Fresh seasonal sliced fruits & Belgian chocolate mousse cups', tag: 'Dessert' }
    ],
    highlights: [
      'Hot Food Warmers & Good Tableware',
      'Event Manager at Your Venue',
      'Diet Options (Jain, Vegan, Gluten-Free)',
      'Strict ISO Food Safety & Hygiene Standards'
    ]
  },
  {
    id: 'housewarming',
    category: 'housewarming',
    tabLabel: 'House Warming & Pooja',
    title: 'Auspicious Griha Pravesam Pure Veg Spread',
    subtitle: 'Sattvic Traditional Cooking',
    tagline: 'Pure vegetarian recipes cooked with care, hygiene, and great taste',
    startingPrice: '280',
    servings: '30 to 1,000+ Guests',
    popularFor: 'House Warmings, Upanayanam & Temple Functions',
    heroImage: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1000&q=80',
    keyDishes: [
      { name: 'Sambar & Vadai Platter', description: 'Crispy Medu Vadai with rich drumstick arachuvitta sambar', tag: 'Traditional' },
      { name: 'Pineapple & Jackfruit Rava Kesari', description: 'Aromatic pure ghee sweet with real fruit chunks', tag: 'Auspicious' },
      { name: 'Curd Rice with Pomegranate', description: 'Creamy seasoned curd rice served with homemade pickles', tag: 'Comfort' },
      { name: 'Special Filter Coffee Station', description: 'Freshly brewed Kumbakonam degree filter coffee served hot', tag: 'Beverage' }
    ],
    highlights: [
      '100% Pure Vegetarian Kitchen Guarantee',
      'No Garlic/Onion Menu Customization Available',
      'Compact & Clean Setup for Home Spaces',
      'On-Time Delivery for the Muhurtham Hour'
    ]
  },
  {
    id: 'live-stalls',
    category: 'live-stalls',
    tabLabel: 'Live Stalls & Snacks',
    title: 'Live Cooking Stalls & Chaat',
    subtitle: 'Fun Event Counters',
    tagline: 'Hot live counters that serve fresh snacks in seconds',
    startingPrice: '200',
    servings: '100+ Guests',
    popularFor: 'Birthday Parties, Sangeet & Evening Receptions',
    heroImage: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80',
    keyDishes: [
      { name: 'Delhi Chaat & Pani Puri Counter', description: 'Crispy puris filled with spicy mint water, tamarind chutney & potato', tag: 'Live Chaat' },
      { name: 'Hot Dosa & Uthappam Station', description: 'Crispy paper dosas, podi dosas & cheese uthappams cooked live', tag: 'Live Counter' },
      { name: 'Kulfi & Ice Cream Parlor Counter', description: 'Matka kulfi, falooda & scooped ice creams', tag: 'Sweet Counter' },
      { name: 'Mocktail & Fresh Juice Bar', description: 'Chilled watermelon, mint mojito & tender coconut punches', tag: 'Refreshment' }
    ],
    highlights: [
      'Uniformed Chef Stalls with Themed Decor',
      'High-Speed Live Cooking Stations',
      'Custom Counter Combinations',
      'Fun Food Setup for Kids'
    ]
  }
];

export default function SignatureMenuTeaser() {
  const [activeTab, setActiveTab] = useState<string>('wedding');

  const currentPkg = MENU_PACKAGES.find(p => p.id === activeTab) || MENU_PACKAGES[0];

  return (
    <div className="w-full">
      {/* Tab Navigation Pill Bar */}
      <div className="flex items-center gap-2 sm:gap-3 mb-10 overflow-x-auto no-scrollbar scroll-smooth flex-nowrap sm:flex-wrap justify-start sm:justify-center px-2 py-1">
        {MENU_PACKAGES.map((pkg) => {
          const isActive = pkg.id === activeTab;
          return (
            <button
              key={pkg.id}
              onClick={() => setActiveTab(pkg.id)}
              className={`px-4 sm:px-5 py-2.5 sm:py-3 rounded-full text-sm font-medium transition-colors duration-200 flex items-center space-x-2 border whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer ${
                isActive
                  ? 'bg-carmine text-white border-carmine'
                  : 'bg-card text-foreground/70 border-border hover:border-brass/50 hover:text-brass'
              }`}
            >
              <Utensils className={`h-3.5 w-3.5 ${isActive ? 'text-white/80' : 'text-muted-foreground'}`} />
              <span>{pkg.tabLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Main Content Showcase Card */}
      <div className="bg-card border border-border/80 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl relative overflow-hidden transition-all duration-500">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Image & Quick Specs */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-brass/30 shadow-xl group">
              <Image
                src={currentPkg.heroImage}
                alt={currentPkg.title}
                fill
                sizes="(max-width: 1023px) 100vw, 640px"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                <div>
                  <p className="text-[11px] font-medium text-white/80">Starts from</p>
                  {/* ₹ in sans keeps Fraunces from pulling its 34KB latin-ext
                      subset for a single currency glyph */}
                  <p className="text-2xl font-serif font-bold"><span className="font-sans">₹</span>{currentPkg.startingPrice} <span className="text-xs font-normal font-sans opacity-80">/ plate</span></p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] font-medium text-white/80">Serves</p>
                  <p className="text-xs font-semibold">{currentPkg.servings}</p>
                </div>
              </div>
            </div>

            {/* Package Key Highlights Checklist */}
            <div className="bg-background/60 border border-border/60 rounded-2xl p-4 space-y-2.5">
              <p className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-brass" /> What&apos;s included
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-foreground/85">
                {currentPkg.highlights.map((h, i) => (
                  <div key={i} className="flex items-start space-x-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-carmine shrink-0 mt-0.5" />
                    <span className="leading-tight">{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Title, Subtitle, Key Dishes List */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="space-y-2 border-b border-border/60 pb-5">
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Popular for </span>
                {currentPkg.popularFor.toLowerCase()}
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold font-serif text-foreground">
                {currentPkg.title}
              </h3>
              <p className="text-sm text-brass font-medium">
                {currentPkg.subtitle}
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
                {currentPkg.tagline}
              </p>
            </div>

            {/* Featured Dishes List */}
            <div className="space-y-3">
              <p className="text-xs font-semibold text-foreground/90 flex items-center gap-2">
                <ChefHat className="h-4 w-4 text-brass" /> Featured menu items
              </p>
              
              <div className="space-y-2.5">
                {currentPkg.keyDishes.map((dish, idx) => (
                  <div 
                    key={idx} 
                    className="p-3 bg-background/80 hover:bg-background border border-border/60 hover:border-brass/40 rounded-xl transition-all duration-300 flex items-start justify-between gap-3 group"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-sm text-foreground group-hover:text-brass transition">
                          {dish.name}
                        </span>
                        {dish.tag && (
                          <span className="text-[10px] font-medium text-brass-ink bg-brass/10 px-1.5 py-0.5 rounded">
                            {dish.tag}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground leading-snug">
                        {dish.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                href="/packages"
                className="px-6 py-3 bg-carmine hover:bg-carmine-hover text-white text-sm font-medium rounded-xl transition flex items-center space-x-2"
              >
                <span>View all packages</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/booking"
                className="px-6 py-3 border border-border text-foreground/80 hover:border-brass/50 hover:text-brass text-sm font-medium rounded-xl transition flex items-center space-x-2"
              >
                <Users className="h-4 w-4" />
                <span>Customize this menu</span>
              </Link>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
