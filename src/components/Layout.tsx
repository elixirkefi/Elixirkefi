import { Link } from 'react-router-dom';
import { Clock, CupSoda, Gift, Grape, IceCream2, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { FALLBACK_CATEGORIES, whatsappLink, type SiteSettings } from '@/lib/supabase';

export function WhatsAppFloat({ settings }: { settings: SiteSettings }) {
  if (!settings.whatsapp_number) return null;
  return (
    <a
      href={whatsappLink(settings.whatsapp_number, 'Hello ELIXIR KEFI! I would like to place an order.')}
      target="_blank"
      rel="noreferrer"
      aria-label="Order on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-xl transition-transform duration-300 hover:scale-110"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-white" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
      </svg>
    </a>
  );
}

const categoryIcons: Record<string, typeof IceCream2> = {
  ice_cream: IceCream2,
  chocolates: Gift,
  dry_fruits: Grape,
  drinks: CupSoda,
};

const categoryAccents: Record<string, { icon: string; blob: string }> = {
  ice_cream: { icon: 'text-cocoa-500', blob: 'bg-cocoa-400/15' },
  chocolates: { icon: 'text-gold-600', blob: 'bg-gold-500/15' },
  dry_fruits: { icon: 'text-pistachio-500', blob: 'bg-pistachio-400/20' },
  drinks: { icon: 'text-mint-500', blob: 'bg-mint-400/20' },
};

export function ProductPlaceholder({ category }: { category: string }) {
  const Icon = categoryIcons[category] ?? IceCream2;
  const tones: Record<string, string> = {
    ice_cream: 'from-cream-200 via-cream-100 to-gold-300/40',
    chocolates: 'from-cocoa-600 via-cocoa-500 to-cocoa-400',
    dry_fruits: 'from-gold-300 via-cream-200 to-cream-100',
    drinks: 'from-mint-100 via-cream-100 to-gold-400/50',
  };
  return (
    <div
      className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${tones[category] ?? tones.ice_cream}`}
    >
      <Icon className="h-14 w-14 text-cocoa-500/40" strokeWidth={1.2} />
    </div>
  );
}

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="bg-cocoa-900 text-cream-200">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl font-semibold text-cream-100">
              ELIXIR <span className="text-gold-400">KEFI</span>
            </p>
            <p className="mt-1 text-sm italic text-gold-300">A Little Happiness in Every Bite</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream-200/70">
              Premium ice creams, chocolates, dry fruits and refreshing drinks — crafted for
              moments of joy in Thrissur.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">Explore</p>
            <ul className="mt-4 space-y-2 text-sm">
              {FALLBACK_CATEGORIES.map((c) => (
                <li key={c.key}>
                  <Link
                    to={`/products?category=${c.key}`}
                    className="transition-colors hover:text-gold-400"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/admin" className="text-cream-200/50 transition-colors hover:text-gold-400">
                  Owner Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">Visit Us</p>
            <ul className="mt-4 space-y-3 text-sm">
              {settings.address && (
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  {settings.address}
                </li>
              )}
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                {settings.opening_hours || 'Opening hours coming soon'}
              </li>
              {settings.phone && (
                <li>
                  <a href={`tel:${settings.phone}`} className="flex items-center gap-2 transition-colors hover:text-gold-400">
                    <Phone className="h-4 w-4 text-gold-400" /> {settings.phone}
                  </a>
                </li>
              )}
              {settings.instagram_url && (
                <li>
                  <a
                    href={settings.instagram_url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 transition-colors hover:text-gold-400"
                  >
                    <Instagram className="h-4 w-4 text-gold-400" /> Follow us on Instagram
                  </a>
                </li>
              )}
              {settings.whatsapp_number && (
                <li>
                  <a
                    href={whatsappLink(settings.whatsapp_number, 'Hello ELIXIR KEFI!')}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 transition-colors hover:text-gold-400"
                  >
                    <Mail className="h-4 w-4 text-gold-400" /> Chat on WhatsApp
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-cream-100/10 pt-6 text-center text-xs text-cream-200/50">
          © {new Date().getFullYear()} ELIXIR KEFI · Kalathode, Thrissur, Kerala. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
