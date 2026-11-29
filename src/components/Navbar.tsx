import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Instagram, Menu, Phone, ShoppingBag, X } from 'lucide-react';
import { whatsappLink } from '@/lib/supabase';
import type { SiteSettings } from '@/lib/supabase';

const links = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Our Products' },
  { to: '/contact', label: 'Visit Us' },
];

export default function Navbar({ settings }: { settings: SiteSettings }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navTone = scrolled
    ? 'bg-cream-50/95 shadow-md text-cocoa-800'
    : 'bg-transparent text-cream-100';

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-300 ${navTone} ${
          scrolled ? 'backdrop-blur-md' : ''
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-full font-display text-lg font-bold ${
                scrolled ? 'bg-cocoa-800 text-gold-400' : 'bg-gold-500 text-cocoa-900'
              }`}
            >
              EK
            </span>
            <span className="font-display text-lg font-semibold tracking-wide">
              ELIXIR <span className="text-gold-500">KEFI</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `text-sm font-medium tracking-wide transition-colors hover:text-gold-500 ${
                    isActive ? 'text-gold-500' : ''
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            {settings.instagram_url && (
              <a
                href={settings.instagram_url}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="rounded-full p-2 transition-colors hover:text-gold-500"
              >
                <Instagram className="h-5 w-5" />
              </a>
            )}
            {settings.phone && (
              <a
                href={`tel:${settings.phone}`}
                aria-label="Call us"
                className="rounded-full p-2 transition-colors hover:text-gold-500"
              >
                <Phone className="h-5 w-5" />
              </a>
            )}
            <Link
              to="/products"
              className="rounded-full bg-gold-500 px-5 py-2.5 text-sm font-semibold text-cocoa-900 shadow-md transition-all duration-300 hover:bg-gold-400 hover:-translate-y-0.5"
            >
              Order Now
            </Link>
          </div>

          <button
            className="rounded-full p-2 md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        {open && (
          <div className="border-t border-cocoa-800/10 bg-cream-50 px-5 pb-6 pt-2 text-cocoa-800 md:hidden">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-3 text-base font-medium ${
                    isActive ? 'bg-cream-200 text-cocoa-900' : ''
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            {settings.whatsapp_number && (
              <a
                href={whatsappLink(
                  settings.whatsapp_number,
                  'Hello ELIXIR KEFI! I would like to place an order.',
                )}
                target="_blank"
                rel="noreferrer"
                className="mt-3 flex items-center justify-center gap-2 rounded-full bg-gold-500 px-5 py-3 text-sm font-semibold text-cocoa-900"
              >
                <ShoppingBag className="h-4 w-4" /> Order on WhatsApp
              </a>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
