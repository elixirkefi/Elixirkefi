import { useState } from 'react';
import { Clock, MapPin, MessageCircle, Phone, Send, ShoppingBag } from 'lucide-react';
import { useSettings } from '@/hooks/useSiteData';
import { useReveal } from '@/hooks/useReveal';
import { supabase, whatsappLink } from '@/lib/supabase';

const MAPS_QUERY = encodeURIComponent('Kalathode, Thrissur, Kerala, India');

export default function Contact() {
  const settings = useSettings();
  useReveal([]);

  const [form, setForm] = useState({ name: '', message: '' });
  const [sent, setSent] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedMessage = form.message.trim();
    if (!trimmedName || !trimmedMessage) return;
    if (trimmedName) localStorage.setItem('ek-customer-name', trimmedName);
    await supabase.from('enquiries').insert({ name: trimmedName, message: trimmedMessage });
    const text = `Hello ELIXIR KEFI! This is an order enquiry.\n\n• Name: ${trimmedName}\n\n• Message: ${trimmedMessage}`;
    window.open(whatsappLink(settings.whatsapp_number || '', text), '_blank');
    setSent(true);
    setForm({ name: '', message: '' });
  };

  return (
    <div className="min-h-screen pt-28">
      <section className="bg-cocoa-900 py-14 text-cream-100">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="section-label">Visit Us</p>
          <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">
            Come Say Hello
          </h1>
          <p className="mt-3 max-w-xl text-sm text-cream-200/70">
            Find us in Kalathode, Thrissur — or reach out on WhatsApp and we will be delighted to
            help.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="reveal space-y-4 lg:col-span-2">
            <InfoCard
              icon={<MapPin className="h-5 w-5" />}
              title="Our Address"
              lines={[settings.address || 'Kalathode, Thrissur, Kerala, India']}
            />
            <InfoCard
              icon={<Clock className="h-5 w-5" />}
              title="Opening Hours"
              lines={[settings.opening_hours || 'Opening hours coming soon']}
            />
            {settings.phone && (
              <InfoCard
                icon={<Phone className="h-5 w-5" />}
                title="Call Us"
                lines={[settings.phone]}
                href={`tel:${settings.phone}`}
              />
            )}
            {settings.whatsapp_number && (
              <a
                href={whatsappLink(settings.whatsapp_number, 'Hello ELIXIR KEFI!')}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl bg-[#25D366]/10 p-5 ring-1 ring-[#25D366]/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#25D366]/20"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#25D366] text-white">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-cocoa-800">WhatsApp Us</span>
                  <span className="block text-xs text-cocoa-800/60">
                    Fastest way to place an order
                  </span>
                </span>
              </a>
            )}
            {settings.instagram_url && (
              <a
                href={settings.instagram_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-cocoa-800/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 text-white">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-cocoa-800">Instagram</span>
                  <span className="block text-xs text-cocoa-800/60">
                    Follow @elixirkefi for new treats
                  </span>
                </span>
              </a>
            )}
          </div>

          <div className="reveal lg:col-span-3">
            <div className="overflow-hidden rounded-3xl shadow-md ring-1 ring-cocoa-800/5">
              <iframe
                title="ELIXIR KEFI location — Kalathode, Thrissur"
                src={`https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`}
                className="h-80 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="mt-8 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-cocoa-800/5">
              <h2 className="font-display text-2xl font-semibold text-cocoa-800">
                Send an Enquiry
              </h2>
              <p className="mt-2 text-sm text-cocoa-800/60">
                Fill this in and we will open WhatsApp with your message ready to send. A copy is
                saved so we never miss your enquiry.
              </p>
              <form onSubmit={submit} className="mt-6 space-y-4">
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full rounded-2xl border border-cocoa-800/10 bg-cream-50 px-5 py-3.5 text-sm text-cocoa-800 placeholder:text-cocoa-800/40 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/25"
                />
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="What would you like to order or ask about?"
                  className="w-full rounded-2xl border border-cocoa-800/10 bg-cream-50 px-5 py-3.5 text-sm text-cocoa-800 placeholder:text-cocoa-800/40 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/25"
                />
                <button type="submit" className="btn-gold w-full sm:w-auto">
                  <Send className="h-4 w-4" /> Send via WhatsApp
                </button>
                {sent && (
                  <p className="rounded-2xl bg-green-50 px-5 py-3 text-sm text-green-700">
                    WhatsApp should have opened with your message. If not, check that you are
                    allowed pop-ups.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function InfoCard({
  icon,
  title,
  lines,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  lines: string[];
  href?: string;
}) {
  const body = (
    <>
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/15 text-gold-600">
        {icon}
      </span>
      <span>
        <span className="block text-sm font-semibold text-cocoa-800">{title}</span>
        {lines.map((l) => (
          <span key={l} className="block text-xs leading-relaxed text-cocoa-800/60">
            {l}
          </span>
        ))}
      </span>
    </>
  );
  const cls =
    'flex items-start gap-4 rounded-2xl bg-white p-5 ring-1 ring-cocoa-800/5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md';
  return href ? (
    <a href={href} className={cls}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}
