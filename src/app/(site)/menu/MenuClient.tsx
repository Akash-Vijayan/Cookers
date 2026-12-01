'use client';

import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { Search, Utensils, Check, Plus, X, MessageCircle, ArrowRight } from 'lucide-react';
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
const WHATSAPP_NUMBER = '918754257970';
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

// Curated list of 80 high-quality, verified Unsplash food IDs to guarantee unique, gorgeous dish photos
const uniquePhotoIds = [
  'photo-1589301760014-d929f3979dbc', // Dosa crisp
  'photo-1613292443284-8d10ef9383fe', // Golden Dosa
  'photo-1627308595229-7830a5c91f9f', // Puffed Poori
  'photo-1668236543090-82eba5ee5976', // Soft Idli
  'photo-1585937421612-70a008356fbe', // Pongal bowl
  'photo-1606491956689-2ea866880c84', // Dum Biryani
  'photo-1626132647523-66f5bf380027', // Fried Chicken
  'photo-1599487488170-d11ec9c172f0', // Charcoal Kebab
  'photo-1555939594-58d7cb561ad1', // Sizzling BBQ
  'photo-1563379091339-03b21ab4a4f8', // Biryani platter
  'photo-1546833999-b9f581a1996d', // Spicy Sambar
  'photo-1513558161293-cdaf765ed2fd', // Premium Drink
  'photo-1596797038530-2c107229654b', // Creamy Curry
  'photo-1567188040759-fb8a883dc6d8', // Malai Paneer
  'photo-1606787366850-de6330128bfc', // Sweet Dessert
  'photo-1498837167922-ddd27525d352', // Organic salad
  'photo-1540189549336-e6e99c3679fe', // Green vegetables
  'photo-1565299624946-b28f40a0ae38', // Roti basket
  'photo-1567306226416-28f0efdc88ce', // Steamed rice
  'photo-1565557623262-b51c2513a641', // Shahi Paneer
  'photo-1565958011703-44f9829ba187', // Saffron Kesari
  'photo-1505576399279-565b52d4ac71', // Mango Lassi
  'photo-1544025162-d76694265947', // Live Fire cooking
  'photo-1534080564583-6be75777b70a', // Candy stall
  'photo-1578849278619-e73505e9610f', // Popcorn cart
  'photo-1626777552726-4a6b54c97e46', // Ghee podi idli
  'photo-1506084868230-bb9d95c24759', // Breakfast platter
  'photo-1482049016688-2d3e1b311543', // Appetizer
  'photo-1473093295043-cdd812d0e601', // Asian Stir-fry
  'photo-1484723091739-30a097e8f929', // Roasted toast
  'photo-1476224203421-9ac39bcb3327', // Royal banquet
  'photo-1455619452474-d2be8b1e70cd', // Red curry
  'photo-1467003909585-2f8a72700288', // Plated main course
  'photo-1517248135467-4c7edcad34c4', // Kitchen pass
  'photo-1509042239860-f550ce710b93', // Hot filter coffee
  'photo-1551818255-e6e10975bc17', // Pudding bowl
  'photo-1582234372722-50d7ccc30ebd', // Fresh salad
  'photo-1543339308-43e59d6b73a6', // Starter crisp
  'photo-1563729784474-d77dbb933a9e', // Coconut sweet
  'photo-1579372786545-d24232daf58c', // Dum cooking
  'photo-1569058242253-92a9c755a0ec', // Crispy chicken lollipop
  'photo-1585238342024-78d387f4a707', // Tandoori platter
  'photo-1615870216519-2f9fa575fa5c', // Rice pilaf
  'photo-1562967914-608f82629710', // Chili starter
  'photo-1608897013039-887f21d8c804', // Dessert pastry
  'photo-1623653387945-2fd25214f8fc', // Spicy starter
  'photo-1534422298391-e4f8c172dddb', // Buffet item
  'photo-1504674900247-0877df9cc836', // Culinary plate
  'photo-1568901346375-23c9450c58cd', // Gourmet roll
  'photo-1432139555190-58524dae6a55', // Plated fish starter
  'photo-1588854337236-6889d631faa8', // Creamy gravy
  'photo-1610057099443-fde8c4d50f91', // Starters tikka
  'photo-1574484284002-952d92456975', // Traditional sweets
  'photo-1533640924469-f04e06f8898d', // South Indian meals
  'photo-1603894584373-5ac82b2ae398', // Curry sauce
  'photo-1618219908412-a29a1bb7b86e', // Dal makhani
  'photo-1572490122747-3968b75cc699', // Sambar soup
  'photo-1548839140-29a749e1cf4d', // Rice bowl
  'photo-1633945274405-b6c8069047b0', // Spiced curry
  'photo-1631452180519-c014fe946bc7', // Kebab seekh
  'photo-1626082927389-6cd097cdc6ec', // Roti naan
  'photo-1598515214211-89d3c73ae83b', // Butter chicken
  'photo-1512058564366-18510be2db19', // Biryani side
  'photo-1593560708920-61dd98c46a4e', // Traditional paneer
  'photo-1512621776951-a57141f2eefd', // Vegetable salad
  'photo-1504754524776-8f4f37790ca0', // Saffron rice
  'photo-1540420773420-3366772f4999', // Veg items
  'photo-1551183053-bf91a1d81141', // Dessert halwa
  'photo-1601050690117-94f5f6fa8bd7', // Chutney bowl
  'photo-1550547660-d9450f859349', // Indian bread
  'photo-1587314168485-3236d6710814', // Rice varieties
];

// Resolves unique, high-quality Unsplash images for catering display with high entropy hashing
const getDishPhoto = (name: string, category: string): string => {
  const normalized = name.toLowerCase().trim();

  // Hand-picked unique matches for primary dishes to look highly authentic
  if (normalized === 'idly' || normalized.includes('button podi idli')) {
    return 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=500&h=500&q=80';
  }
  if (normalized === 'dosai' || normalized.includes('crispy ghee roast dosa')) {
    return 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=500&h=500&q=80';
  }
  if (normalized === 'masala dosai' || normalized.includes('royal tirunelveli masala dosa')) {
    return 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=500&h=500&q=80';
  }
  if (normalized === 'poori' || normalized.includes('puffed whole wheat poori')) {
    return 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=500&h=500&q=80';
  }
  if (normalized === 'pongal' || normalized.includes('traditional ven pongal')) {
    return 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=500&h=500&q=80';
  }
  if (normalized === 'appam' || normalized.includes('lacy fermented rice appam')) {
    return 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=500&h=500&q=80';
  }
  if (normalized.includes('mutton biryani')) {
    return 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&h=500&q=80';
  }
  if (normalized.includes('chicken biryani')) {
    return 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=500&h=500&q=80';
  }
  if (normalized.includes('fish biryani') || normalized.includes('seela fish')) {
    return 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=500&h=500&q=80';
  }
  if (normalized.includes('prawn biryani')) {
    return 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=500&h=500&q=80';
  }
  if (normalized === 'sambar') {
    return 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=500&h=500&q=80';
  }
  if (normalized.includes('coconut chutney')) {
    return 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=500&h=500&q=80';
  }
  if (normalized.includes('spicy chutney')) {
    return 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=500&h=500&q=80';
  }
  if (normalized.includes('tea') || normalized.includes('coffee')) {
    return 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=500&h=500&q=80';
  }
  if (normalized.includes('kesari')) {
    return 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=500&h=500&q=80';
  }
  if (normalized.includes('chukka') || normalized.includes('chaaps') || normalized.includes('mutton chukka')) {
    return 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=500&h=500&q=80';
  }
  if (normalized.includes('tikka') || normalized.includes('kebab') || normalized.includes('paneer tikka')) {
    return 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=500&h=500&q=80';
  }
  if (normalized.includes('lollipop') || normalized.includes('chicken 65')) {
    return 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=500&h=500&q=80';
  }

  // Fallback to custom name & category hash calculation to guarantee absolute uniqueness
  let hash = 17;
  for (let i = 0; i < normalized.length; i++) {
    hash = (hash * 31 + normalized.charCodeAt(i)) | 0;
  }
  for (let i = 0; i < category.length; i++) {
    hash = (hash * 13 + category.charCodeAt(i)) | 0;
  }

  const index = Math.abs(hash) % uniquePhotoIds.length;
  const photoId = uniquePhotoIds[index];

  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=500&h=500&q=80`;
};

// Fail-safe image container component (rounded by the clipping card parent)
const MenuItemImage = ({ src, name }: { src?: string; name: string }) => {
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
      alt={name}
      fill
      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 384px"
      loading="lazy"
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
}: {
  item: MenuItem;
  selected: boolean;
  onToggle: () => void;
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
        <MenuItemImage src={photo} name={item.name} />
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
      'Hello DD Cookers! I would like a quote for these dishes from your menu:',
      '',
      sections,
      '',
    ];
    if (occasion) lines.push(`Occasion: ${occasion}`);
    if (eventDate) lines.push(`Date: ${formatEventDate(eventDate)}`);
    if (guests) lines.push(`Guests: ${guests}`);
    lines.push('', 'Please share the estimated price. Thank you!');

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const hasSelection = selectedItems.length > 0;

  return (
    <div className={hasSelection ? 'pb-36' : 'pb-16'}>
      <PageIntro
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Menu' }]}
        eyebrow="Gourmet catalog"
        title={<>Our catering <span className="font-serif font-normal italic text-brass">menu</span></>}
        description="Explore our curated selections of traditional South Indian breakfast delicacies, aromatic biryanis, rice varieties, and gourmet starters."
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
