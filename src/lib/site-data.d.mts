// Type declarations for site-data.mjs (kept in sync by the generator that
// produced the .mjs — update both together).

export interface SiteMenuItem {
  id: string;
  name: string;
  description: string;
  category: string;
  availability: boolean;
  dietaryTag: string;
  imageUrl: string;
  price?: number | null;
}

export interface SitePackage {
  id: string;
  name: string;
  description: string;
  price: number;
  guestCapacity: number;
  menuHighlights: string;
  servicesIncluded: string;
  isFeatured: boolean;
}

export interface SiteService {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  imageUrl: string;
  category: string;
}

export interface SiteGalleryItem {
  id: string;
  imageUrl: string;
  category: string;
  caption: string;
}

export declare const MENU_ITEMS: SiteMenuItem[];
export declare const PACKAGES: SitePackage[];
export declare const SERVICES: SiteService[];
export declare const GALLERY_STOCK: SiteGalleryItem[];
