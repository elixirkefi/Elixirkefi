import { Link } from 'react-router-dom';
import { ArrowRight, Award, Clock, IceCream2, MapPin, Quote, Sparkles, Star } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import {
  useActiveBanners,
  useActiveTestimonials,
  useCategories,
  useProducts,
  useSettings,
} from '@/hooks/useSiteData';
import { useReveal } from '@/hooks/useReveal';
import { FALLBACK_CATEGORIES, type Product, type SiteSettings } from '@/lib/supabase';

const categoryIcons: Record<string, typeof IceCream2> = {
  ice_cream: IceCream2,
  chocolates: Sparkles,
  dry_fruits: Award,
  drinks: Star,
};

const categoryAccents: Record<string, { icon: string; blob: string }> = {
  ice_cream: { icon: 'text-cocoa-400', blob: 'bg-cocoa-400/15' },
  chocolates: { icon: 'text-gold-400', blob: 'bg-gold-500/15' },
  dry_fruits: { icon: 'text-pistachio-400', blob: 'bg-pistachio-400/20' },
  drinks: { icon: 'text-mint-400', blob: 'bg-mint-400/20' },
};

const fallbackTestimonials = [
  {
    name: 'Anjali R.',
    text: 'The best dessert spot in Thrissur! The imported chocolates and the family packs of ice cream are always fresh and delicious.',
  },
  {
    name: 'Muhammed S.',
    text: 'Their Medjool dates and premium nuts are top quality. I order on WhatsApp and it is always ready when I arrive.',
  },
  {
    name: 'Deepa K.',
    text: 'A little happiness in every bite is exactly right. Lovely presentation, friendly staff and a beautiful little shop.',
  },
];

function BannerMarquee({ messages }: { messages: string[] }) {
  const doubled = [...messages, ...messages, ...messages, ...messages];
  return (
    <div className="overflow-hidden bg-cocoa-900 py-2.5 text-cream-100">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap px-4 text-xs font-medium uppercase tracking-[0.15em]">
        {doubled.map((m, i) => (
          <span key={i} className="flex items-center gap-3">
            <Sparkles className="h-3 w-3 text-gold-400" /> {m}
          </span>
        ))}
      </div>
    </div>
  );
}

function CategoryTile({ cat, index }: { cat: { key: string; label: string; blurb: string | null }; index: number }) {
  const Icon = categoryIcons[cat.key] ?? IceCream2;
  const accent = categoryAccents[cat.key] ?? { icon: 'text-gold-400', blob: 'bg-gold-500/10' };
  return (
    <Link
      to={`/products?category=${cat.key}`}
      className="reveal group relative overflow-hidden rounded-3xl bg-cocoa-800 p-8 text-cream-100 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className={`absolute -right-8 -top-8 h-36 w-36 rounded-full ${accent.blob} transition-transform duration-500 group-hover:scale-[1.8]`} />
      <Icon className={`h-9 w-9 ${accent.icon}`} strokeWidth={1.4} />
      <h3 className="mt-5 font-display text-2xl font-semibold">{cat.label}</h3>
      <p className="mt-2 text-sm text-cream-200/70">{cat.blurb}</p>
      <span className={`mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${accent.icon}`}>
        Explore <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export default function Home({ settings }: { settings: SiteSettings }) {
  const { products, loading, error } = useProducts();
  const banners = useActiveBanners();
  const dbCats = useCategories();
  const dbTestimonials = useActiveTestimonials();
  useReveal([products.length, dbCats.length, dbTestimonials.length]);

  const CATEGORIES = dbCats.length > 0 ? dbCats : FALLBACK_CATEGORIES;
  const testimonials = dbTestimonials.length > 0 ? dbTestimonials : fallbackTestimonials;

  const featured = products.filter((p) => p.is_featured && p.is_available).slice(0, 4);
  const available = products.filter((p) => p.is_available);

  return (
    <div>
      {banners.length > 0 && (
        <div className="fixed-top-offset">
          <BannerMarquee messages={banners.map((b) => b.message)} />
        </div>
      )}

      {/* Hero */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-cocoa-900">
        <div
          className="absolute inset-0 bg-gradient-to-br from-cocoa-900 via-cocoa-800 to-cocoa-700"
          aria-hidden="true"
        />
        <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" aria-hidden="true" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-cream-200/5 blur-3xl" aria-hidden="true" />

        <div className="relative mx-auto max-w-7xl px-5 py-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.35em] text-gold-400">
              Ice Cream · Chocolates · Dry Fruits · Drinks
            </p>
            <h1
              className="animate-fade-up mt-6 font-display text-5xl font-semibold leading-[1.1] text-cream-100 sm:text-6xl lg:text-7xl"
              style={{ animationDelay: '120ms' }}
            >
              Discover Your
              <span className="block italic text-gold-400">Happy Place</span>
            </h1>
            <p
              className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-cream-200/80 sm:text-lg"
              style={{ animationDelay: '240ms' }}
            >
              Indulge in delicious ice creams, premium chocolates, refreshing drinks and carefully
              selected dry fruits at ELIXIR KEFI.
            </p>
            <div
              className="animate-fade-up mt-10 flex flex-wrap gap-4"
              style={{ animationDelay: '360ms' }}
            >
              <Link to="/products" className="btn-gold">
                Explore Our Products <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="btn-outline">
                Visit Our Store <MapPin className="h-4 w-4" />
              </Link>
            </div>

            <div
              className="animate-fade-up mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-cream-200/60"
              style={{ animationDelay: '480ms' }}
            >
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold-400" /> Kalathode, Thrissur
              </span>
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-gold-400" /> {settings.opening_hours}
              </span>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-10 right-10 hidden animate-float-slow lg:block">
          <div className="flex h-40 w-40 items-center justify-center rounded-full border border-gold-500/30 bg-cocoa-800/40 backdrop-blur-sm">
            <IceCream2 className="h-16 w-16 text-gold-400" strokeWidth={1} />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="section-label">Our World of Treats</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-cocoa-800 sm:text-4xl">
            Something Sweet for Everyone
          </h2>
          <p className="mt-4 text-cocoa-800/60">
            From creamy scoops to hand-selected nuts, every shelf at ELIXIR KEFI is stocked with
            moments of joy.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c, i) => (
            <CategoryTile key={c.key} cat={c} index={i} />
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="bg-cream-100 py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="reveal flex items-end justify-between">
            <div>
              <p className="section-label">Handpicked for you</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-cocoa-800 sm:text-4xl">
                Featured & Bestsellers
              </h2>
            </div>
            <Link
              to="/products"
              className="hidden items-center gap-2 text-sm font-semibold text-gold-600 transition-colors hover:text-cocoa-800 sm:flex"
            >
              View all products <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {error && (
            <p className="mt-8 rounded-2xl bg-red-50 px-5 py-4 text-sm text-red-700">{error}</p>
          )}
          {loading ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-80 animate-pulse rounded-3xl bg-cocoa-800/5" />
              ))}
            </div>
          ) : featured.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((p) => (
                <ProductCard key={p.id} product={p} settings={settings} />
              ))}
            </div>
          ) : (
            <p className="mt-8 text-sm text-cocoa-800/60">
              Featured treats are being curated — browse the full catalogue in the meantime.
            </p>
          )}
        </div>
      </section>

      {/* Story / promise */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="reveal grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <div className="flex aspect-[4/3] items-center justify-center rounded-[2rem] bg-gradient-to-br from-gold-300/60 via-cream-200 to-cream-100 shadow-lg">
              <IceCream2 className="h-32 w-32 text-cocoa-500/30" strokeWidth={0.8} />
            </div>
            <div className="absolute -bottom-6 -right-4 rounded-2xl bg-cocoa-900 px-6 py-5 text-cream-100 shadow-xl sm:right-8">
              <p className="font-display text-3xl font-semibold text-gold-400">100%</p>
              <p className="text-xs uppercase tracking-[0.2em] text-cream-200/70">Fresh & premium</p>
            </div>
          </div>
          <div>
            <p className="section-label">Our Promise</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-cocoa-800 sm:text-4xl">
              A Little Happiness in Every Bite
            </h2>
            <p className="mt-5 leading-relaxed text-cocoa-800/70">
              ELIXIR KEFI began with a simple wish: to bring world-class desserts and snacks to
              Kalathode. Every tub of ice cream, every bar of chocolate and every handful of nuts
              on our shelves is chosen with care — so that every visit ends with a smile.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                'Premium and imported chocolates from trusted makers',
                'Hand-selected dry fruits, dates and nuts',
                'Family packs and party sizes for every celebration',
                'Fresh, chilled drinks and juices made to order',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-cocoa-800/80">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-500/20">
                    <Star className="h-3 w-3 fill-gold-600 text-gold-600" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-cocoa-900 py-20 text-cream-100">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="reveal mx-auto max-w-2xl text-center">
            <p className="section-label">Sweet Words</p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
              Loved by Our Customers
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="reveal rounded-3xl bg-cocoa-800/60 p-7 ring-1 ring-cream-100/10 transition-all duration-300 hover:-translate-y-1 hover:ring-gold-500/40"
              >
                <Quote className="h-7 w-7 text-gold-400" />
                <blockquote className="mt-4 text-sm leading-relaxed text-cream-200/85">
                  {t.text}
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-2 text-sm font-medium">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-500/20 text-xs font-semibold text-gold-400">
                    {t.name.charAt(0)}
                  </span>
                  {t.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="reveal relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-gold-400 to-gold-500 px-8 py-14 text-center shadow-xl sm:px-14">
          <h2 className="font-display text-3xl font-semibold text-cocoa-900 sm:text-4xl">
            Craving Something Sweet?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-cocoa-800">
            Browse the catalogue and order your favourites straight through WhatsApp — we will have
            them packed and ready.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/products"
              className="rounded-full bg-cocoa-900 px-7 py-3 text-sm font-semibold text-cream-100 transition-all duration-300 hover:-translate-y-0.5 hover:bg-cocoa-700"
            >
              Browse Products
            </Link>
            <Link
              to="/contact"
              className="rounded-full border border-cocoa-900/30 bg-transparent px-7 py-3 text-sm font-semibold text-cocoa-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-cocoa-900 hover:text-cream-100"
            >
              Find Our Store
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
