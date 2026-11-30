import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { useProducts, useCategories, useSettings } from '@/hooks/useSiteData';
import { useReveal } from '@/hooks/useReveal';
import { FALLBACK_CATEGORIES, type Category, type SiteSettings } from '@/lib/supabase';

export default function Products({ settings }: { settings: SiteSettings }) {
  const { products, loading, error } = useProducts();
  const dbCats = useCategories();
  const CATEGORIES = dbCats.length > 0 ? dbCats : FALLBACK_CATEGORIES;
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [showUnavailable, setShowUnavailable] = useState(false);

  useReveal([products.length, activeCategory, query]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (!showUnavailable && !p.is_available) return false;
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (q) {
        const haystack = `${p.name} ${p.description ?? ''}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [products, activeCategory, query, showUnavailable]);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof filtered>();
    for (const p of filtered) {
      const list = map.get(p.category) ?? [];
      list.push(p);
      map.set(p.category, list);
    }
    return CATEGORIES.filter((c) => map.has(c.key)).map((c) => ({
      ...c,
      items: map.get(c.key)!,
    }));
  }, [filtered, CATEGORIES]);

  return (
    <div className="min-h-screen pt-28">
      <section className="bg-cocoa-900 py-14 text-cream-100">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="section-label">Our Catalogue</p>
          <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">
            Explore Every Delight
          </h1>
          <p className="mt-3 max-w-xl text-sm text-cream-200/70">
            Ice creams, chocolates, dry fruits and refreshing drinks — all in one place. Tap
            “Price on Request” items to ask us the price directly on WhatsApp.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="sticky top-16 z-30 -mx-5 bg-cream-50/95 px-5 py-4 backdrop-blur-md lg:mx-0 lg:rounded-2xl lg:px-4 lg:shadow-sm">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <FilterChip
                label="All"
                active={activeCategory === 'all'}
                onClick={() => setActiveCategory('all')}
              />
              {CATEGORIES.map((c) => (
                <FilterChip
                  key={c.key}
                  label={c.label}
                  active={activeCategory === c.key}
                  onClick={() => setActiveCategory(c.key)}
                />
              ))}
            </div>
            <div className="flex items-center gap-3">
              <div className="relative flex-1 lg:w-64 lg:flex-none">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-cocoa-800/40" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search treats..."
                  className="w-full rounded-full border border-cocoa-800/10 bg-white py-2.5 pl-10 pr-4 text-sm text-cocoa-800 placeholder:text-cocoa-800/40 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/25"
                />
              </div>
              <button
                onClick={() => setShowUnavailable(!showUnavailable)}
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-semibold ring-1 transition-colors ${
                  showUnavailable
                    ? 'bg-cocoa-800 text-cream-100 ring-cocoa-800'
                    : 'bg-white text-cocoa-800/60 ring-cocoa-800/10 hover:text-cocoa-800'
                }`}
                title="Show or hide unavailable items"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                {showUnavailable ? 'Hiding none' : 'Hide sold out'}
              </button>
            </div>
          </div>
        </div>

        {error && (
          <p className="mt-8 rounded-2xl bg-red-50 px-5 py-4 text-sm text-red-700">{error}</p>
        )}

        {loading ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-80 animate-pulse rounded-3xl bg-cocoa-800/5" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-16 text-center">
            <p className="font-display text-2xl text-cocoa-800">No treats found</p>
            <p className="mt-2 text-sm text-cocoa-800/60">
              Try a different search or category — or ask us on WhatsApp, we may have it in store.
            </p>
          </div>
        ) : (
          grouped.map((group) => (
            <div key={group.key} className="mt-12">
              <h2 className="font-display text-2xl font-semibold text-cocoa-800">
                {group.label}
                <span className="ml-3 align-middle text-xs font-normal uppercase tracking-widest text-cocoa-800/40">
                  {group.items.length} items
                </span>
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {group.items.map((p) => (
                  <ProductCard key={p.id} product={p} settings={settings} />
                ))}
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
        active
          ? 'bg-cocoa-800 text-cream-100 shadow-md'
          : 'bg-white text-cocoa-800/70 ring-1 ring-cocoa-800/10 hover:bg-cream-200'
      }`}
    >
      {label}
    </button>
  );
}
