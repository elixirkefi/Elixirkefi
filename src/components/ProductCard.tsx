import { useEffect, useState } from 'react';
import { MessageCircle, Minus, Plus, Star, X } from 'lucide-react';
import {
  categoryLabel,
  parseFlavours,
  whatsappLink,
  type Product,
  type SiteSettings,
} from '@/lib/supabase';
import { ProductPlaceholder } from '@/components/Layout';

export function formatPrice(price: number | null): string {
  if (price == null) return 'Price on Request';
  return `₹${price.toFixed(2).replace(/\.00$/, '')}`;
}

function useCustomerName() {
  const [name, setName] = useState(() => localStorage.getItem('ek-customer-name') ?? '');
  useEffect(() => {
    if (name.trim()) localStorage.setItem('ek-customer-name', name.trim());
  }, [name]);
  return [name, setName] as const;
}

export default function ProductCard({
  product,
  settings,
}: {
  product: Product;
  settings: SiteSettings;
}) {
  const flavours = parseFlavours(product);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useCustomerName();
  const [nameOpen, setNameOpen] = useState(false);

  const toggleFlavour = (f: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(f)) next.delete(f);
      else next.add(f);
      return next;
    });
  };

  const buildMessage = (customerName: string) => {
    const lines = [
      'Hello ELIXIR KEFI! I would like to place an order enquiry:',
      '',
      `• Product: ${product.name}`,
    ];
    if (flavours.length > 0) {
      lines.push(
        `• Flavours: ${selected.size > 0 ? Array.from(selected).join(', ') : 'Please suggest'}`,
      );
    }
    lines.push(
      `• Quantity: ${quantity}`,
      `• Price: ${formatPrice(product.price)}`,
      `• Name: ${customerName}`,
      '',
      'Please confirm availability and details. Thank you!',
    );
    return lines.join('\n');
  };

  const openWhatsApp = () => {
    const trimmed = name.trim();
    if (!trimmed) {
      setNameOpen(true);
      return;
    }
    if (!settings.whatsapp_number) return;
    window.open(whatsappLink(settings.whatsapp_number, buildMessage(trimmed)), '_blank');
  };

  const submitName = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed || !settings.whatsapp_number) return;
    setNameOpen(false);
    window.open(whatsappLink(settings.whatsapp_number, buildMessage(trimmed)), '_blank');
  };

  return (
    <article className="reveal group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-cocoa-800/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
      <div className="relative h-52 overflow-hidden">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <ProductPlaceholder category={product.category} />
        )}
        {product.is_featured && (
          <span className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-cocoa-900/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-400 backdrop-blur-sm">
            <Star className="h-3 w-3 fill-gold-400" /> Bestseller
          </span>
        )}
        {!product.is_available && (
          <div className="absolute inset-0 flex items-center justify-center bg-cream-50/80 backdrop-blur-[2px]">
            <span className="rounded-full bg-cocoa-800 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cream-100">
              Currently unavailable
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-600">
          {categoryLabel(product.category)}
        </p>
        <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-cocoa-800">
          {product.name}
        </h3>
        {product.description && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-cocoa-800/60">
            {product.description}
          </p>
        )}

        {flavours.length > 0 && product.is_available && (
          <div className="mt-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-cocoa-800/50">
              Choose flavours (optional)
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {flavours.map((f) => {
                const active = selected.has(f);
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => toggleFlavour(f)}
                    aria-pressed={active}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 active:scale-95 ${
                      active
                        ? 'bg-cocoa-800 text-cream-100 shadow-sm'
                        : 'bg-cream-100 text-cocoa-800/70 ring-1 ring-cocoa-800/10 hover:bg-cream-200'
                    }`}
                  >
                    {f}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {product.is_available && (
          <div className="mt-4 flex items-center gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-cocoa-800/50">
              Qty
            </span>
            <div className="flex items-center gap-1 rounded-full bg-cream-100 p-1 ring-1 ring-cocoa-800/10">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
                className="flex h-7 w-7 items-center justify-center rounded-full text-cocoa-800 transition-colors hover:bg-cream-300 disabled:opacity-30"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-6 text-center text-sm font-semibold text-cocoa-800">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                aria-label="Increase quantity"
                className="flex h-7 w-7 items-center justify-center rounded-full text-cocoa-800 transition-colors hover:bg-cream-300"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="font-display text-xl font-semibold text-cocoa-800">
            {formatPrice(product.price)}
          </span>
          {settings.whatsapp_number && product.is_available && (
            <button
              onClick={openWhatsApp}
              className="flex items-center gap-1.5 rounded-full bg-[#25D366]/10 px-4 py-2 text-xs font-semibold text-cocoa-800 ring-1 ring-[#25D366]/40 transition-all duration-300 hover:bg-[#25D366] hover:text-white active:scale-95"
            >
              <MessageCircle className="h-3.5 w-3.5" /> Order
            </button>
          )}
        </div>
      </div>

      {nameOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-cocoa-900/60 p-4 backdrop-blur-sm"
          onClick={() => setNameOpen(false)}
        >
          <form
            onSubmit={submitName}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl bg-white p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-display text-xl font-semibold text-cocoa-800">Your Name</h3>
                <p className="mt-1 text-xs text-cocoa-800/60">
                  So we know who the order is for — we will remember it for next time.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setNameOpen(false)}
                className="rounded-full p-1.5 text-cocoa-800/40 hover:bg-cream-200"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <input
              autoFocus
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Anjali"
              className="mt-5 w-full rounded-2xl border border-cocoa-800/10 bg-cream-50 px-4 py-3 text-sm text-cocoa-800 placeholder:text-cocoa-800/40 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/25"
            />
            <button
              type="submit"
              disabled={!name.trim()}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:brightness-105 disabled:opacity-40"
            >
              <MessageCircle className="h-4 w-4" /> Continue to WhatsApp
            </button>
          </form>
        </div>
      )}
    </article>
  );
}
