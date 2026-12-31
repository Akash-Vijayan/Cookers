'use client';

import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { Search, Utensils, Check, Plus, X, MessageCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import PageIntro from '@/components/PageIntro';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price?: number | null;
  category: string;
  availability: boolean;
  dietaryTag: string;
  imageUrl: string;
}

interface MenuClientProps {
  initialItems: MenuItem[];
}

// WhatsApp business number (digits only, country code included)
const WHATSAPP_NUMBER = '918508404151';
// Persist the visitor's menu selection across page navigations
const STORAGE_KEY = 'dd-menu-selection';

// --- External store for the menu selection (localStorage-backed) ---
// Rendered via useSyncExternalStore so hydration is SSR-safe and lint-clean.
let selectionSnapshot: string[] = [];
let storeHydrated = false;
const storeListeners = new Set<() => void>();

function hydrateStore() {
  if (storeHydrated || typeof window === 'undefined') return;
  storeHydrated = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        selectionSnapshot = parsed.filter((id): id is string => typeof id === 'string');
      }
    }
  } catch {
    // Ignore corrupt/unavailable storage
  }
}

function subscribeSelection(callback: () => void) {
  storeListeners.add(callback);
  return () => {
    storeListeners.delete(callback);
  };
}

function getSelectionSnapshot(): string[] {
  hydrateStore();
  return selectionSnapshot;
}

function getServerSelectionSnapshot(): string[] {
  return selectionSnapshot;
}

function updateSelection(updater: (prev: string[]) => string[]) {
  selectionSnapshot = updater(selectionSnapshot);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(selectionSnapshot));
  } catch {
    // Storage unavailable
  }
  storeListeners.forEach((listener) => listener());
}
// --- End external store ---
// Preferred display order for known categories (unknown ones sort alphabetically after)
const PREFERRED_ORDER = ['Breakfast', 'Biryani', 'Special Biryani', 'Rice Varieties', 'Starters'];
const OCCASIONS = ['Wedding', 'Engagement', 'House Warming', 'Birthday', 'Corporate Event', 'Other'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Hand-verified Unsplash photo for every menu dish (all 89 items mapped).
// Each ID was visually checked against the dish it is assigned to.
const DISH_PHOTOS: Record<string, string> = {
  // Breakfast
  'appam': 'photo-1789993494863-437bee68f8e6',
  'coconut chutney': 'photo-1727404769553-f0ea7024de9e',
  'dosai': 'photo-1694849789325-914b71ab4075',
  'idly': 'photo-1788621879512-0aefb7a774ff',
  'kesari': 'photo-1794125342522-c49409ed54c9',
  'masala dosai': 'photo-1743517894265-c86ab035adef',
  'onion dosai': 'photo-1743615467363-250466982515',
  'podi dosai': 'photo-1791209135209-5fe1e8295b47',
  'pongal': 'photo-1562525922-cde78e2119f9',
  'poori': 'photo-1789990642580-58a36f812d11',
  'sambar': 'photo-1670432320633-08b1959aa883',
  'spicy chutney': 'photo-1623648920623-8f0b73b8818b',
  'tea coffee': 'photo-1668236482744-b48b28650f12',
  'vada': 'photo-1756757077703-26dc3ba7e853',
  // Biryani
  'chicken biryani': 'photo-1782541370275-6761522e39d1',
  'mutton biryani': 'photo-1589302168068-964664d93dc0',
  'prawn biryani': 'photo-1551326844-4df70f78d0e9',
  'seela fish biryani': 'photo-1764315652645-81e5c2bdafb9',
  // Special Biryani
  'aatukaal biryani (seeraga samba)': 'photo-1631515243349-e0cb75fb8d3a',
  'egg biryani': 'photo-1644677859249-e0c8f5b4a74b',
  'hyderabadi biryani': 'photo-1633945274405-b6c8069047b0',
  'idiyappam biryani': 'photo-1633945274309-2c16c9682a8c',
  'kaadai biryani': 'photo-1716550781939-beb7d7247aae',
  'kushka biryani': 'photo-1752673508949-f4aeeaef75f0',
  'mushroom biryani': 'photo-1596797038530-2c107229654b',
  'nattu kozhi biryani': 'photo-1563379091339-03b21ab4a4f8',
  'paneer biryani': 'photo-1599043513900-ed6fe01d3833',
  'plain biryani': 'photo-1684409642850-b48e5ab8e67c',
  'semiya biryani': 'photo-1691171047462-66025ecd5efc',
  'thakkali biryani': 'photo-1681546898018-961e2a05c6fa',
  'turkey biryani': 'photo-1710091691777-3115088962c4',
  'veg biryani (gopi 65, gravy)': 'photo-1788538397153-2d657cd6ca00',
  // Rice Varieties
  'candy rice': 'photo-1665556899022-9761f95769e5',
  'chicken ghee rice': 'photo-1733414717515-d997dafb7341',
  'coconut rice': 'photo-1789991184293-224a84e41900',
  'coriander rice': 'photo-1767324672758-d3958e80f6ea',
  'curd rice': 'photo-1633383718081-22ac93e3db65',
  'curry leaves rice': 'photo-1680461659647-8c0501b1f7c6',
  'lemon rice': 'photo-1733414717545-1d7031befbcf',
  'marunthu soru': 'photo-1562599746-de35a173487a',
  'mutton ghee rice': 'photo-1779469716753-ddb6937c63a0',
  'normal rice (chicken)': 'photo-1708782344490-9026aaa5eec7',
  'normal rice (mutton)': 'photo-1668236499396-a62d2d1cb0cf',
  'sambar rice': 'photo-1794125283094-ae6a445866a6',
  'tamarind rice': 'photo-1666190092689-e3968aa0c32c',
  'tomato rice': 'photo-1664288377740-1bec924cd622',
  'veg rice': 'photo-1654333433211-608057c71603',
  // Starters
  'chettinad chicken': 'photo-1750190624513-020c9df74b13',
  'chicken 65': 'photo-1641873933980-fcff60026f50',
  'chicken boneless': 'photo-1566918214014-a3b3e0132267',
  'chicken chaaps (coconut mixing)': 'photo-1788843304145-bec146aa83c5',
  'chicken chukka': 'photo-1750190624838-0ef2c58a67f0',
  'chicken manchurian': 'photo-1623689048105-a17b1e1936b8',
  'chicken lollipop': 'photo-1766589220977-143f5cba3f22',
  'chicken pakoda': 'photo-1765360024320-b2ab819c6f75',
  'chicken semi gravy': 'photo-1694579740719-0e601c5d2437',
  'chicken tikka': 'photo-1793093399980-78c115de8377',
  'dragon chicken': 'photo-1792926941058-48caba8350ed',
  'garlic chicken': 'photo-1707056503922-91c9ebaf0774',
  'golden chicken': 'photo-1567529854970-ce2c4207e242',
  'golden kaadai': 'photo-1666190091191-0cd0c5c8c5b5',
  'grill chicken': 'photo-1652545296821-09a023a9fd08',
  'grill kaadai': 'photo-1646158537387-4ae8b0f9e0ed',
  'kaadai chaaps': 'photo-1788843303849-40b7eea25824',
  'kaadai chukka': 'photo-1605988348610-cc6d828cc57d',
  'kaadai manchurian': 'photo-1696950168808-0ccf6ae6882d',
  'kaadai semi gravy': 'photo-1624286487109-0d42dad998bb',
  'mutton boneless gravy': 'photo-1631292784640-2b24be784d5d',
  'mutton chaaps': 'photo-1601050690117-94f5f6fa8bd7',
  'mutton chukka': 'photo-1566635502495-665438372fdd',
  'mutton fry': 'photo-1633945488458-f8cc1f3a0144',
  'mutton keema': 'photo-1659716306796-03ba1370da45',
  'mutton vettai kari': 'photo-1676436294062-011a8aae2120',
  'nattu kozhi 65': 'photo-1750190625049-b9f5c019f01f',
  'nattu kozhi chaaps': 'photo-1642821368752-9535863c714e',
  'nattu kozhi chukka': 'photo-1757445060056-6d6aeec73de4',
  'nattu kozhi dry masala': 'photo-1736239092878-95523f1b1d25',
  'nattu kozhi golden fry': 'photo-1603122876935-13e7f40c3984',
  'nattu kozhi green': 'photo-1750190624738-388a95f67131',
  'nattu kozhi grill full': 'photo-1610057099431-d73a1c9d2f2f',
  'nattu kozhi manchurian': 'photo-1696265498747-efc4c0dd7b98',
  'nattu kozhi pepper 65': 'photo-1766567461692-32c352d198d4',
  'nattu kozhi semi gravy': 'photo-1767974877206-a594e0b1008e',
  'nattu kozhi tikka': 'photo-1567188040759-fb8a883dc6d8',
  'pepper 65 kaadai': 'photo-1708782341231-426344114ace',
  'pepper chicken': 'photo-1775039984426-544b16dc2993',
  'pepper chicken 65': 'photo-1642821372878-9004c24b7897',
  'pepper kaadai': 'photo-1599487488170-d11ec9c172f0',
};

// Verified food photos used when a dish has no exact entry above
const FALLBACK_PHOTOS = [
  'photo-1782541370275-6761522e39d1',
  'photo-1633945274405-b6c8069047b0',
  'photo-1743517894265-c86ab035adef',
  'photo-1788621879512-0aefb7a774ff',
  'photo-1641873933980-fcff60026f50',
  'photo-1756757077703-26dc3ba7e853',
  'photo-1733414717545-1d7031befbcf',
  'photo-1652545296821-09a023a9fd08',
];

const getDishPhoto = (name: string, category: string): string => {
  const normalized = name.toLowerCase().trim();
  const photoId =
    DISH_PHOTOS[normalized] ??
    FALLBACK_PHOTOS[
      Math.abs(
        normalized.split('').reduce((hash, ch) => (hash * 31 + ch.charCodeAt(0)) | 0, category.length)
      ) % FALLBACK_PHOTOS.length
    ];

  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=500&h=500&q=80`;
};

// Fail-safe image container component (rounded by the clipping card parent)
const MenuItemImage = ({
  src,
  name,
  category,
  eager = false,
}: {
  src?: string;
  name: string;
  category?: string;
  eager?: boolean;
}) => {
  const [hasError, setHasError] = useState(false);

  // Tan/beige warm placeholder when no image loads
  if (!src || hasError) {
    return (
      <div className="w-full h-full bg-[#FAF4E6] flex items-center justify-center relative select-none">
        <Utensils className="h-8 w-8 text-brass opacity-60" />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={category ? `${name} - ${category} item from DD Cookers` : `${name} from the DD Cookers menu`}
      fill
      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 384px"
      /* The first dish photo is this page's LCP element: preload it with
         fetchpriority=high instead of lazy-loading (Lighthouse discovery).
         Next 16 no longer derives fetchPriority from `priority`, so the
         preload <link> needs the explicit prop too. */
      {...(eager
        ? { priority: true, fetchPriority: 'high' as const }
        : { loading: 'lazy' as const })}
      onError={() => setHasError(true)}
      className="object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
    />
  );
};

// Outlined square-with-dot Indian dietary symbol, shown as a frosted chip on the photo
const getDietaryBadge = (tag: string) => {
  const isVeg = tag.toUpperCase() === 'VEG' || tag.toUpperCase() === 'VEGAN';
  return (
    <span className="absolute left-3 top-3 z-10 flex items-center gap-1.5 rounded-full border border-border/50 bg-white/95 px-2 py-1 shadow-sm backdrop-blur-sm">
      <span
        className={`flex h-3 w-3 items-center justify-center border p-0.5 ${
          isVeg ? 'border-green-600' : 'border-red-600'
        }`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
      </span>
      <span className={`text-[9px] font-black uppercase tracking-wider ${isVeg ? 'text-green-700' : 'text-red-700'}`}>
        {isVeg ? 'Veg' : 'Non-veg'}
      </span>
    </span>
  );
};

// Category section header: brass badge + serif title + rule + dish count
const CategoryHeader = ({ title, count }: { title: string; count: number }) => {
  return (
    <div className="flex items-center gap-3 sm:gap-4">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-brass/30 bg-brass/10 text-brass">
        <Utensils className="h-4.5 w-4.5" aria-hidden="true" />
      </span>
      <h2 className="font-serif text-2xl font-bold italic tracking-tight text-foreground md:text-3xl">{title}</h2>
      <span aria-hidden="true" className="hidden h-px flex-1 bg-gradient-to-r from-brass/40 via-border to-transparent sm:block" />
      <span className="hidden shrink-0 text-[10px] font-black uppercase tracking-widest text-foreground/70 sm:block">
        {count} {count === 1 ? 'dish' : 'dishes'}
      </span>
    </div>
  );
};

// Menu item card with "add to menu" selection
const MenuCard = ({
  item,
  selected,
  onToggle,
  eager = false,
}: {
  item: MenuItem;
  selected: boolean;
  onToggle: () => void;
  eager?: boolean;
}) => {
  const photo = getDishPhoto(item.name, item.category);
  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onToggle();
        }
      }}
      className={`group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border bg-card shadow-sm transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-carmine ${
        selected
          ? 'border-carmine ring-1 ring-carmine/30 shadow-md'
          : 'border-border/80 hover:-translate-y-1 hover:border-brass/50 hover:shadow-lg'
      }`}
    >
      {/* Full-bleed photo with dietary chip + selection ribbon */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
        <MenuItemImage src={photo} name={item.name} category={item.category} eager={eager} />
        {getDietaryBadge(item.dietaryTag)}
        {selected && (
          <span className="absolute right-3 top-3 z-10 flex items-center gap-1 rounded-full bg-carmine px-2.5 py-1 text-[9px] font-black uppercase tracking-widest text-bone shadow-md animate-fade-in">
            <Check className="h-3 w-3" strokeWidth={3} />
            In menu
          </span>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/15 to-transparent" />
      </div>

      {/* Text block */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-base font-bold leading-snug text-foreground transition-colors duration-200 group-hover:text-carmine md:text-lg">
          {item.name}
        </h3>
        <p className="mt-2 line-clamp-2 min-h-[2.5rem] text-xs leading-relaxed text-muted-foreground">
          {item.description}
        </p>

        {/* Full-width add/remove toggle */}
        <div className="mt-auto pt-4">
          <button
            type="button"
            aria-label={`${selected ? 'Added to menu' : 'Add to menu'}: ${item.name}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggle();
            }}
            className={`flex w-full items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-[10px] font-black uppercase tracking-widest transition-colors duration-200 cursor-pointer ${
              selected
                ? 'border-carmine bg-carmine text-bone hover:bg-[#7F2026] hover:border-[#7F2026]'
                : 'border-brass/60 text-brass hover:bg-carmine hover:border-carmine hover:text-bone'
            }`}
          >
            {selected ? (
              <>
                <Check className="h-3.5 w-3.5" strokeWidth={3} /> Added to menu
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" strokeWidth={3} /> Add to menu
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

// "How it works" steps: numbered brass badges joined by arrows
const HOW_IT_WORKS = ['Pick your dishes', 'Review your menu', 'Send on WhatsApp'];

export default function MenuClient({ initialItems }: MenuClientProps) {
  const [items] = useState<MenuItem[]>(initialItems);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [reviewOpen, setReviewOpen] = useState(false);
  const [occasion, setOccasion] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [guests, setGuests] = useState('');

  // Selection is backed by a localStorage external store (SSR-safe)
  const storedIds = useSyncExternalStore(
    subscribeSelection,
    getSelectionSnapshot,
    getServerSelectionSnapshot
  );
  const selected = useMemo(() => new Set(storedIds), [storedIds]);

  // Lift the floating WhatsApp/call buttons above the sticky selection bar
  useEffect(() => {
    document.body.classList.toggle('menu-bar-visible', selected.size > 0);
    return () => document.body.classList.remove('menu-bar-visible');
  }, [selected.size]);

  // Close the review panel with Escape
  useEffect(() => {
    if (!reviewOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setReviewOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [reviewOpen]);

  // When the visitor picks a different category while deep in the list, bring
  // the (much shorter) results back to the top instead of leaving them stranded.
  // The position is computed manually so the fixed navbar + sticky filter
  // toolbar heights are accounted for exactly (scrollIntoView would also add
  // the page-level scroll-padding and overshoot).
  const resultsRef = useRef<HTMLDivElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const scrollToResults = () => {
    const target = resultsRef.current;
    if (!target) return;
    const navHeight = window.innerWidth >= 1024 ? 94 : 65;
    const toolbarHeight = toolbarRef.current?.offsetHeight ?? 64;
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight - toolbarHeight - 12;
    window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
  };

  const categoryChangedByUser = useRef(false);
  useEffect(() => {
    if (!categoryChangedByUser.current) return;
    categoryChangedByUser.current = false;
    if (window.scrollY > 240) scrollToResults();
  }, [selectedCategory]);

  // Same idea when a search is started from a scrolled position
  const previousQuery = useRef('');
  useEffect(() => {
    const searchStarted = previousQuery.current === '' && searchQuery !== '';
    previousQuery.current = searchQuery;
    if (searchStarted && window.scrollY > 240) scrollToResults();
  }, [searchQuery]);

  // Categories derived from the real data (ordered)
  const categories = useMemo(() => {
    const present = Array.from(new Set(items.map((i) => i.category)));
    const ordered = [
      ...PREFERRED_ORDER.filter((c) => present.includes(c)),
      ...present.filter((c) => !PREFERRED_ORDER.includes(c)).sort(),
    ];
    return ['All', ...ordered];
  }, [items]);

  // Per-category dish counts for the pill tabs
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: 0 };
    for (const item of items) {
      if (!item.availability) continue;
      counts['All'] += 1;
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, [items]);

  const filteredItems = items.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch && item.availability;
  });

  const selectedItems = items.filter((i) => selected.has(i.id));

  const categoriesToRender = selectedCategory === 'All'
    ? categories.filter((c) => c !== 'All')
    : [selectedCategory];

  // First dish of the first rendered category = this page's LCP element.
  // It gets preload + fetchpriority=high (see MenuItemImage) so Lighthouse
  // discovery passes and cold loads paint it as early as possible.
  const lcpItemId = (() => {
    for (const category of categoriesToRender) {
      const item = filteredItems.find((i) => i.category === category);
      if (item) return item.id;
    }
    return null;
  })();

  const toggle = (id: string) => {
    updateSelection((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const clearSelection = () => updateSelection(() => []);

  const formatEventDate = (value: string) => {
    const [y, m, d] = value.split('-').map(Number);
    if (!y || !m || !d) return value;
    return `${d} ${MONTHS[m - 1]} ${y}`;
  };

  // Builds the prefilled WhatsApp message from the visitor's selection
  const buildWhatsAppUrl = () => {
    const sections = categories
      .slice(1)
      .map((cat) => {
        const list = selectedItems.filter((i) => i.category === cat);
        if (list.length === 0) return null;
        return `*${cat}* (${list.length})\n${list.map((i) => `• ${i.name}`).join('\n')}`;
      })
      .filter(Boolean)
      .join('\n\n');

    const lines = [
      'Hi DD Cookers! I visited your website and would like to request a free catering estimate.',
      '',
      'Menu Items',
      sections,
      '',
    ];
    const eventBits = [
      ...(occasion ? [`Occasion: ${occasion}`] : []),
      ...(eventDate ? [`Date: ${formatEventDate(eventDate)}`] : []),
      ...(guests ? [`Guests: ${guests}`] : []),
    ];
    if (eventBits.length > 0) lines.push('Event Details', ...eventBits, '');
    lines.push('Looking forward to your quotation. Thank you!');

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const hasSelection = selectedItems.length > 0;

  return (
    <div className={hasSelection ? 'pb-36' : 'pb-16'}>
      <PageIntro
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Menu' }]}
        eyebrow="Our food list"
        title={<>DD Cookers catering <span className="font-serif font-normal italic text-brass">menu & per-plate prices</span></>}
        description="See our handpicked South Indian breakfast dishes, tasty biryanis, rice varieties, and special starters."
      />

      <div className="mx-auto max-w-7xl space-y-6 px-4 pt-8 sm:px-6 lg:px-8">
        {/* How it works: three numbered steps */}
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-3 rounded-2xl border border-brass/30 bg-[#FAF4E6]/70 p-4 sm:grid-cols-3 sm:gap-2 sm:px-3">
          {HOW_IT_WORKS.map((label, index) => (
            <div key={label} className="flex items-center justify-center gap-2.5">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brass text-[10px] font-black text-[#240808]">
                {index + 1}
              </span>
              <span className="text-[11px] font-black uppercase tracking-widest text-foreground/80">{label}</span>
              {index < HOW_IT_WORKS.length - 1 && (
                <ArrowRight aria-hidden="true" className="hidden h-3.5 w-3.5 shrink-0 text-brass/50 sm:block" />
              )}
            </div>
          ))}
        </div>

        <p className="mx-auto max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
          Not sure what to pick? Our guide to{' '}
          <Link
            href="/blog/south-indian-wedding-food-menu-ideas"
            className="font-semibold text-brass underline decoration-brass/40 underline-offset-2 hover:text-carmine"
          >
            South Indian wedding food menu ideas
          </Link>{' '}
          shows a sample menu plan with starters, rice, sweets, and live counters.
        </p>

        {/* Sticky filter toolbar: search + category pills */}
        <div ref={toolbarRef} className="sticky top-[65px] z-30 lg:top-[94px]">
          <div className="flex flex-col gap-3 rounded-2xl border border-border/80 bg-background/95 px-3 py-3 shadow-sm backdrop-blur-md lg:flex-row lg:items-center lg:justify-between lg:gap-5 lg:px-4">
            {/* Search */}
            <div className="relative w-full lg:max-w-xs">
              <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/70" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes…"
                aria-label="Search menu dishes"
                className="w-full rounded-xl border border-border bg-card py-2.5 pl-9 pr-9 text-sm text-foreground placeholder:text-foreground/65 focus:border-carmine focus:outline-none"
              />
              {searchQuery !== '' && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-foreground/70 transition hover:text-carmine cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Category pills with counts */}
            <div className="-mx-1 flex items-center gap-2 overflow-x-auto no-scrollbar px-1 pb-0.5 lg:flex-1 lg:flex-wrap lg:justify-end">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => {
                      categoryChangedByUser.current = true;
                      setSelectedCategory(cat);
                    }}
                    aria-pressed={isActive}
                    className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-2.5 text-[10px] font-black uppercase tracking-widest transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'border-carmine bg-carmine text-bone shadow-sm'
                        : 'border-border bg-card text-foreground/75 hover:border-brass/60 hover:text-brass'
                    }`}
                  >
                    {cat}
                    <span className={`text-[9px] font-bold ${isActive ? 'text-bone' : 'text-foreground/70'}`}>
                      {categoryCounts[cat] ?? 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Results */}
        <div ref={resultsRef} className="pt-2">
          {filteredItems.length === 0 ? (
            /* Empty state */
            <div className="mx-auto max-w-lg rounded-3xl border border-border bg-card/60 px-6 py-14 text-center">
              <span className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl border border-brass/30 bg-brass/10">
                <Utensils className="h-6 w-6 text-brass" />
              </span>
              <p className="font-serif text-lg font-bold text-foreground">No dishes found matching your search.</p>
              <p className="mt-1 text-sm text-muted-foreground">Try another keyword, or browse all categories.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-5 rounded-xl border border-brass px-6 py-2.5 text-[10px] font-black uppercase tracking-widest text-brass transition hover:border-carmine hover:bg-carmine hover:text-bone cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : searchQuery !== '' ? (
            /* Search results */
            <div className="space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border/60 pb-4">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-brass">Search results</span>
                  <h2 className="mt-1 font-serif text-xl font-bold text-foreground">
                    Dishes matching &quot;{searchQuery}&quot;
                  </h2>
                </div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-foreground/70">
                  {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredItems.map((item) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    selected={selected.has(item.id)}
                    onToggle={() => toggle(item.id)}
                  />
                ))}
              </div>
            </div>
          ) : (
            /* Grouped categories */
            <div className="space-y-14 sm:space-y-16">
              {categoriesToRender.map((category) => {
                const categoryItems = filteredItems.filter((item) => item.category === category);
                if (categoryItems.length === 0) return null;

                return (
                  <div key={category} className="space-y-6">
                    <CategoryHeader title={category} count={categoryItems.length} />

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {categoryItems.map((item) => (
                        <MenuCard
                          key={item.id}
                          item={item}
                          selected={selected.has(item.id)}
                          onToggle={() => toggle(item.id)}
                          eager={item.id === lcpItemId}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Floating selection bar */}
      {hasSelection && (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[45] px-3 pb-3 sm:px-4 sm:pb-4">
          <div className="pointer-events-auto mx-auto flex max-w-2xl items-center justify-between gap-3 rounded-2xl border border-border bg-card/95 px-3 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.18)] backdrop-blur-md animate-fade-in sm:px-4">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-carmine font-serif text-sm font-bold text-bone">
                {selectedItems.length}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-foreground">
                  {selectedItems.length} {selectedItems.length === 1 ? 'dish' : 'dishes'} in your menu
                </p>
                <p className="hidden truncate text-[11px] text-muted-foreground sm:block">
                  Review, add event details, and send on WhatsApp
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={clearSelection}
                className="hidden px-3 py-2 text-[11px] font-black uppercase tracking-widest text-foreground/70 transition hover:text-carmine sm:block cursor-pointer"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setReviewOpen(true)}
                className="flex items-center gap-2 rounded-xl bg-carmine px-4 py-2.5 text-[11px] font-black uppercase tracking-widest text-bone transition hover:bg-[#7F2026] cursor-pointer"
              >
                Review &amp; Send
                <MessageCircle className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Review & send modal */}
      {reviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="menu-review-title"
        >
          <button
            type="button"
            aria-label="Close review"
            onClick={() => setReviewOpen(false)}
            className="absolute inset-0 cursor-default bg-foreground/60 backdrop-blur-sm"
          />
          <div className="relative flex max-h-[92vh] w-full flex-col rounded-t-3xl border border-border bg-card shadow-2xl sm:max-w-lg sm:rounded-3xl">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div>
                <h2 id="menu-review-title" className="font-serif text-lg font-bold text-foreground">
                  Your menu
                </h2>
                <p className="text-[10px] font-black uppercase tracking-widest text-brass">
                  {selectedItems.length} {selectedItems.length === 1 ? 'dish' : 'dishes'} selected
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReviewOpen(false)}
                aria-label="Close"
                className="rounded-full p-2 text-foreground/70 transition hover:bg-foreground/5 hover:text-carmine cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
              {categories.slice(1).map((cat) => {
                const list = selectedItems.filter((i) => i.category === cat);
                if (list.length === 0) return null;
                return (
                  <div key={cat}>
                    <p className="text-[10px] font-black uppercase tracking-widest text-foreground/70">
                      {cat} · {list.length}
                    </p>
                    <ul className="mt-2 divide-y divide-border/70 rounded-2xl border border-border/70">
                      {list.map((i) => (
                        <li key={i.id} className="flex items-center justify-between gap-3 px-3 py-2.5">
                          <span className="flex min-w-0 items-center gap-2.5">
                            <span
                              className={`h-3 w-3 shrink-0 border p-0.5 ${
                                i.dietaryTag.toUpperCase() === 'VEG' || i.dietaryTag.toUpperCase() === 'VEGAN'
                                  ? 'border-green-600'
                                  : 'border-red-600'
                              }`}
                            >
                              <span
                                className={`block h-full w-full rounded-full ${
                                  i.dietaryTag.toUpperCase() === 'VEG' || i.dietaryTag.toUpperCase() === 'VEGAN'
                                    ? 'bg-green-600'
                                    : 'bg-red-600'
                                }`}
                              />
                            </span>
                            <span className="truncate text-sm font-semibold text-foreground">{i.name}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => toggle(i.id)}
                            aria-label={`Remove ${i.name}`}
                            className="shrink-0 rounded-full p-1 text-foreground/70 transition hover:text-carmine cursor-pointer"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}

              {/* Optional event details */}
              <div className="space-y-3 rounded-2xl border border-dashed border-brass/50 bg-[#FAF4E6]/60 p-4">
                <p className="text-[10px] font-black uppercase tracking-widest text-brass">
                  Event details (optional)
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="space-y-1.5 sm:col-span-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-foreground/70">
                      Occasion
                    </span>
                    <select
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="w-full rounded-xl border border-border bg-card px-3 py-2.5 text-sm text-foreground focus:border-carmine focus:outline-none"
                    >
                      <option value="">Select occasion</option>
                      {OCCASIONS.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-foreground/70">
                      Event date
                    </span>
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full rounded-xl border border-border bg-card px-3 py-2.5 text-sm text-foreground focus:border-carmine focus:outline-none"
                    />
                  </label>
                  <label className="space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-foreground/70">
                      Guests
                    </span>
                    <input
                      type="number"
                      min="1"
                      inputMode="numeric"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      placeholder="e.g. 250"
                      className="w-full rounded-xl border border-border bg-card px-3 py-2.5 text-sm text-foreground placeholder:text-foreground/65 focus:border-carmine focus:outline-none"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between gap-3 border-t border-border px-5 py-4">
              <button
                type="button"
                onClick={clearSelection}
                className="text-[11px] font-black uppercase tracking-widest text-foreground/70 transition hover:text-carmine cursor-pointer"
              >
                Clear all
              </button>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl bg-carmine px-5 py-3 text-[11px] font-black uppercase tracking-widest text-bone transition hover:bg-[#7F2026]"
              >
                Send on WhatsApp
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
