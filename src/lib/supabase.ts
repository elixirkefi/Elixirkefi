import { createClient } from '@supabase/supabase-js';

// Placeholder keeps this module from throwing at load time when the build
// lacks the env vars — a throw here blanks the entire site before React mounts.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'public-anon-key-placeholder';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Product = {
  id: string;
  name: string;
  description: string | null;
  category: string;
  price: number | null;
  image_url: string | null;
  flavours: string | null;
  is_featured: boolean;
  is_available: boolean;
  sort_order: number;
};

export type Banner = {
  id: string;
  message: string;
  is_active: boolean;
  sort_order: number;
};

export type SiteSettings = {
  id: number;
  whatsapp_number: string | null;
  phone: string | null;
  instagram_url: string | null;
  address: string | null;
  opening_hours: string | null;
};

export type Testimonial = {
  id: string;
  name: string;
  text: string;
  is_active: boolean;
  sort_order: number;
};

export type Enquiry = {
  id: string;
  name: string;
  message: string;
  created_at: string;
};

export type Category = {
  id: string;
  key: string;
  label: string;
  blurb: string | null;
  sort_order: number;
};

export const FALLBACK_CATEGORIES: Category[] = [
  { id: 'ice_cream', key: 'ice_cream', label: 'Ice Cream', blurb: 'Yukki sticks, scoops & family tubs', sort_order: 1 },
  { id: 'chocolates', key: 'chocolates', label: 'Chocolates', blurb: 'Premium, imported & assorted bars', sort_order: 2 },
  { id: 'dry_fruits', key: 'dry_fruits', label: 'Dry Fruits & Nuts', blurb: 'Almonds, dates, figs & more', sort_order: 3 },
  { id: 'drinks', key: 'drinks', label: 'Refreshing Drinks', blurb: 'Juices, coolers & cold beverages', sort_order: 4 },
];

export function categoryLabel(key: string, categories?: Category[]): string {
  const found = categories?.find((c) => c.key === key);
  if (found) return found.label;
  return FALLBACK_CATEGORIES.find((c) => c.key === key)?.label ?? key;
}

export function whatsappLink(number: string, message: string): string {
  const digits = number.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_ICE_CREAM_FLAVOURS = [
  'Vanilla',
  'Chocolate',
  'Strawberry',
  'Butterscotch',
  'Mango',
  'Pista',
  'Black Currant',
  'Tender Coconut',
];

export function parseFlavours(product: Pick<Product, 'category' | 'flavours'>): string[] {
  if (product.flavours && product.flavours.trim()) {
    return product.flavours
      .split(',')
      .map((f) => f.trim())
      .filter(Boolean);
  }
  return product.category === 'ice_cream' ? DEFAULT_ICE_CREAM_FLAVOURS : [];
}

export const DEFAULT_SETTINGS: SiteSettings = {
  id: 1,
  whatsapp_number: '',
  phone: '',
  instagram_url: '',
  address: 'Kalathode, Thrissur, Kerala, India',
  opening_hours: 'Open daily: 10:00 AM – 10:00 PM',
};
