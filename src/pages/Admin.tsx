import { useEffect, useRef, useState } from 'react';
import { Check, ImagePlus, Inbox, Loader2, Pencil, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import {
  FALLBACK_CATEGORIES,
  categoryLabel,
  supabase,
  type Banner,
  type Category,
  type Enquiry,
  type Product,
  type SiteSettings,
  type Testimonial,
} from '@/lib/supabase';

type Tab = 'products' | 'banners' | 'testimonials' | 'enquiries' | 'categories' | 'settings';

type TestimonialDraft = {
  id: string | null;
  name: string;
  text: string;
  sort_order: number;
};

type CategoryDraft = {
  id: string | null;
  key: string;
  label: string;
  blurb: string;
  sort_order: number;
};

const emptyTestimonialDraft = (): TestimonialDraft => ({ id: null, name: '', text: '', sort_order: 0 });
const emptyCategoryDraft = (): CategoryDraft => ({ id: null, key: '', label: '', blurb: '', sort_order: 0 });

type Draft = {
  id: string | null;
  name: string;
  description: string;
  category: string;
  price: string;
  image_url: string;
  flavours: string;
  is_featured: boolean;
  is_available: boolean;
  sort_order: number;
};

const emptyDraft = (): Draft => ({
  id: null,
  name: '',
  description: '',
  category: 'ice_cream',
  price: '',
  image_url: '',
  flavours: '',
  is_featured: false,
  is_available: true,
  sort_order: 0,
});

function toDraft(p: Product): Draft {
  return {
    id: p.id,
    name: p.name,
    description: p.description ?? '',
    category: p.category,
    price: p.price == null ? '' : String(p.price),
    image_url: p.image_url ?? '',
    flavours: p.flavours ?? '',
    is_featured: p.is_featured,
    is_available: p.is_available,
    sort_order: p.sort_order,
  };
}

export default function Admin({
  products,
  productsLoading,
  productsError,
  banners,
  testimonials,
  enquiries,
  categories,
  settings,
  reload,
}: {
  products: Product[];
  productsLoading: boolean;
  productsError: string | null;
  banners: Banner[];
  testimonials: Testimonial[];
  enquiries: Enquiry[];
  categories: Category[];
  settings: SiteSettings;
  reload: () => void;
}) {
  const [tab, setTab] = useState<Tab>('products');
  const [draft, setDraft] = useState<Draft | null>(null);
  const [tDraft, setTDraft] = useState<TestimonialDraft | null>(null);
  const [cDraft, setCDraft] = useState<CategoryDraft | null>(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [settingsForm, setSettingsForm] = useState(settings);

  useEffect(() => {
    setSettingsForm(settings);
  }, [settings]);
  const [newBanner, setNewBanner] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const flash = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(null), 3500);
  };

  const saveProduct = async () => {
    if (!draft || !draft.name.trim()) return;
    setSaving(true);
    const row = {
      name: draft.name.trim(),
      description: draft.description.trim() || null,
      category: draft.category,
      price: draft.price === '' ? null : Number(draft.price),
      image_url: draft.image_url.trim() || null,
      flavours: draft.flavours.trim() || null,
      is_featured: draft.is_featured,
      is_available: draft.is_available,
      sort_order: draft.sort_order,
    };
    const { error } = draft.id
      ? await supabase.from('products').update(row).eq('id', draft.id)
      : await supabase.from('products').insert(row);
    setSaving(false);
    if (error) {
      flash('Could not save the product. Please try again.');
      return;
    }
    setDraft(null);
    reload();
    flash(draft.id ? 'Product updated.' : 'Product added.');
  };

  const deleteProduct = async (p: Product) => {
    if (!window.confirm(`Remove "${p.name}" from the catalogue?`)) return;
    await supabase.from('products').delete().eq('id', p.id);
    reload();
    flash('Product removed.');
  };

  const toggleAvailable = async (p: Product) => {
    await supabase.from('products').update({ is_available: !p.is_available }).eq('id', p.id);
    reload();
  };

  const uploadImage = async (file: File) => {
    if (!draft) return;
    setSaving(true);
    const ext = file.name.split('.').pop() ?? 'jpg';
    const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await supabase.storage
      .from('product-images')
      .upload(path, file, { contentType: file.type, upsert: false });
    setSaving(false);
    if (error) {
      flash('Image upload failed. You can still paste an image link instead.');
      return;
    }
    const { data } = supabase.storage.from('product-images').getPublicUrl(path);
    setDraft({ ...draft, image_url: data.publicUrl });
  };

  const saveSettings = async () => {
    setSaving(true);
    const { error } = await supabase
      .from('site_settings')
      .update({ ...settingsForm, updated_at: new Date().toISOString() })
      .eq('id', 1);
    setSaving(false);
    flash(error ? 'Could not save contact details.' : 'Contact details saved.');
    if (!error) reload();
  };

  const addBanner = async () => {
    if (!newBanner.trim()) return;
    await supabase.from('banners').insert({ message: newBanner.trim() });
    setNewBanner('');
    reload();
    flash('Banner added.');
  };

  const toggleBanner = async (b: Banner) => {
    await supabase.from('banners').update({ is_active: !b.is_active }).eq('id', b.id);
    reload();
  };

  const deleteBanner = async (b: Banner) => {
    await supabase.from('banners').delete().eq('id', b.id);
    reload();
  };

  const saveTestimonial = async () => {
    if (!tDraft || !tDraft.name.trim() || !tDraft.text.trim()) return;
    setSaving(true);
    const row = {
      name: tDraft.name.trim(),
      text: tDraft.text.trim(),
      sort_order: tDraft.sort_order,
      is_active: true,
    };
    const { error } = tDraft.id
      ? await supabase.from('testimonials').update(row).eq('id', tDraft.id)
      : await supabase.from('testimonials').insert(row);
    setSaving(false);
    if (error) {
      flash('Could not save the testimonial. Please try again.');
      return;
    }
    setTDraft(null);
    reload();
    flash(tDraft.id ? 'Testimonial updated.' : 'Testimonial added.');
  };

  const toggleTestimonial = async (t: Testimonial) => {
    await supabase.from('testimonials').update({ is_active: !t.is_active }).eq('id', t.id);
    reload();
  };

  const deleteTestimonial = async (t: Testimonial) => {
    if (!window.confirm(`Remove the testimonial from ${t.name}?`)) return;
    await supabase.from('testimonials').delete().eq('id', t.id);
    reload();
  };

  const saveCategory = async () => {
    if (!cDraft || !cDraft.label.trim() || !cDraft.key.trim()) return;
    setSaving(true);
    const row = {
      key: cDraft.key.trim().toLowerCase().replace(/\s+/g, '_'),
      label: cDraft.label.trim(),
      blurb: cDraft.blurb.trim() || null,
      sort_order: cDraft.sort_order,
    };
    const { error } = cDraft.id
      ? await supabase.from('categories').update(row).eq('id', cDraft.id)
      : await supabase.from('categories').insert(row);
    setSaving(false);
    if (error) {
      flash('Could not save the category — the identifier may already be in use.');
      return;
    }
    setCDraft(null);
    reload();
    flash(cDraft.id ? 'Category updated.' : 'Category added.');
  };

  const deleteCategory = async (c: Category) => {
    const inUse = products.some((p) => p.category === c.key);
    if (inUse) {
      flash(`"${c.label}" is used by products and cannot be removed. Move them first.`);
      return;
    }
    if (!window.confirm(`Remove the "${c.label}" category?`)) return;
    await supabase.from('categories').delete().eq('id', c.id);
    reload();
  };

  const deleteEnquiry = async (enq: Enquiry) => {
    if (!window.confirm(`Delete the enquiry from ${enq.name}?`)) return;
    await supabase.from('enquiries').delete().eq('id', enq.id);
    reload();
  };

  return (
    <div className="min-h-screen bg-cream-100 pb-24 pt-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="section-label">Owner Dashboard</p>
            <h1 className="mt-1 font-display text-3xl font-semibold text-cocoa-800">
              Manage Your Shop
            </h1>
          </div>
          {tab === 'products' && !draft && (
            <button onClick={() => setDraft(emptyDraft())} className="btn-gold !py-2.5">
              <Plus className="h-4 w-4" /> Add Product
            </button>
          )}
        </div>

        {notice && (
          <p className="mt-5 flex items-center gap-2 rounded-2xl bg-green-50 px-5 py-3 text-sm text-green-700 ring-1 ring-green-200">
            <Check className="h-4 w-4" /> {notice}
          </p>
        )}

        <div className="mt-8 flex flex-wrap gap-2">
          {(['products', 'banners', 'testimonials', 'enquiries', 'categories', 'settings'] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => {
                setTab(t);
                setDraft(null);
                setTDraft(null);
                setCDraft(null);
              }}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                tab === t
                  ? 'bg-cocoa-800 text-cream-100 shadow'
                  : 'bg-white text-cocoa-800/60 ring-1 ring-cocoa-800/10 hover:text-cocoa-800'
              }`}
            >
              {t === 'banners'
                ? 'Promo banners'
                : t === 'enquiries'
                  ? `Enquiries (${enquiries.length})`
                  : t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* Products tab */}
        {tab === 'products' && (
          <div className="mt-8">
            {draft ? (
              <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-cocoa-800/5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-2xl font-semibold text-cocoa-800">
                    {draft.id ? 'Edit Product' : 'New Product'}
                  </h2>
                  <button
                    onClick={() => setDraft(null)}
                    className="rounded-full p-2 text-cocoa-800/50 hover:bg-cream-200"
                    aria-label="Cancel"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <Field label="Product name">
                    <input
                      className={inputCls}
                      value={draft.name}
                      onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                      placeholder="e.g. Yukki Ice Cream Sticks"
                    />
                  </Field>
                  <Field label="Category">
                    <select
                      className={inputCls}
                      value={draft.category}
                      onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                    >
                      {FALLBACK_CATEGORIES.map((c) => (
                        <option key={c.key} value={c.key}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Price (₹) — leave empty to show “Price on Request”">
                    <input
                      className={inputCls}
                      type="number"
                      min="0"
                      step="0.01"
                      value={draft.price}
                      onChange={(e) => setDraft({ ...draft, price: e.target.value })}
                      placeholder="e.g. 120"
                    />
                  </Field>
                  <Field label="Display order">
                    <input
                      className={inputCls}
                      type="number"
                      value={draft.sort_order}
                      onChange={(e) =>
                        setDraft({ ...draft, sort_order: Number(e.target.value) || 0 })
                      }
                    />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Description">
                      <textarea
                        className={inputCls}
                        rows={2}
                        value={draft.description}
                        onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                        placeholder="A short, tasty description..."
                      />
                    </Field>
                  </div>

                  <div className="sm:col-span-2">
                    <Field
 label="Flavour options (comma-separated) — shown as selectable chips on the product">
                    <input
                      className={inputCls}
                      value={draft.flavours}
                      onChange={(e) => setDraft({ ...draft, flavours: e.target.value })}
                      placeholder="e.g. Vanilla, Chocolate, Mango, Pista"
                    />
                    <span className="mt-1.5 block text-xs text-cocoa-800/50">
                      Leave empty for ice cream products to use the standard flavour list.
                    </span>
                  </Field>
                  </div>

                  <div className="sm:col-span-2">
                    <Field label="Product photo">
                      <div className="flex items-center gap-4">
                        {draft.image_url ? (
                          <img
                            src={draft.image_url}
                            alt="Product"
                            className="h-20 w-20 rounded-2xl object-cover ring-1 ring-cocoa-800/10"
                          />
                        ) : (
                          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-cream-200 text-cocoa-800/40">
                            <ImagePlus className="h-7 w-7" />
                          </div>
                        )}
                        <input
                          ref={fileRef}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) uploadImage(f);
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => fileRef.current?.click()}
                          className="rounded-full bg-cream-200 px-5 py-2.5 text-sm font-semibold text-cocoa-800 transition-colors hover:bg-cream-300"
                        >
                          Upload photo
                        </button>
                        {draft.image_url && (
                          <button
                            type="button"
                            onClick={() => setDraft({ ...draft, image_url: '' })}
                            className="text-xs font-semibold text-red-600 hover:underline"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </Field>
                  </div>

                  <label className="flex items-center gap-3 text-sm text-cocoa-800">
                    <input
                      type="checkbox"
                      checked={draft.is_featured}
                      onChange={(e) => setDraft({ ...draft, is_featured: e.target.checked })}
                      className="h-4 w-4 accent-gold-600"
                    />
                    Show as featured / bestseller
                  </label>
                  <label className="flex items-center gap-3 text-sm text-cocoa-800">
                    <input
                      type="checkbox"
                      checked={draft.is_available}
                      onChange={(e) => setDraft({ ...draft, is_available: e.target.checked })}
                      className="h-4 w-4 accent-gold-600"
                    />
                    Available (visible to customers)
                  </label>
                </div>

                <div className="mt-8 flex gap-3">
                  <button onClick={saveProduct} disabled={saving || !draft.name.trim()} className="btn-gold disabled:opacity-50">
                    {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                    {draft.id ? 'Save Changes' : 'Add Product'}
                  </button>
                  <button
                    onClick={() => setDraft(null)}
                    className="rounded-full bg-cream-200 px-6 py-3 text-sm font-semibold text-cocoa-800 transition-colors hover:bg-cream-300"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-cocoa-800/5">
                {productsLoading ? (
                  <p className="p-10 text-center text-sm text-cocoa-800/60">Loading products...</p>
                ) : productsError ? (
                  <p className="p-10 text-center text-sm text-red-600">{productsError}</p>
                ) : products.length === 0 ? (
                  <p className="p-10 text-center text-sm text-cocoa-800/60">
                    No products yet. Add your first product to get started.
                  </p>
                ) : (
                  <ul className="divide-y divide-cocoa-800/5">
                    {products.map((p) => (
                      <li key={p.id} className="flex items-center gap-4 px-6 py-4">
                        {p.image_url ? (
                          <img
                            src={p.image_url}
                            alt=""
                            className="h-14 w-14 rounded-xl object-cover ring-1 ring-cocoa-800/10"
                          />
                        ) : (
                          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-cream-200 text-xs font-semibold text-cocoa-800/40">
                            EK
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-cocoa-800">
                            {p.name}
                            {p.is_featured && (
                              <span className="ml-2 rounded-full bg-gold-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-gold-600">
                                Featured
                              </span>
                            )}
                          </p>
                          <p className="text-xs text-cocoa-800/50">
                            {categoryLabel(p.category)} ·{' '}
                            {p.price == null ? 'Price on Request' : `₹${p.price}`}
                          </p>
                        </div>
                        <button
                          onClick={() => toggleAvailable(p)}
                          className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                            p.is_available
                              ? 'bg-green-50 text-green-700 ring-1 ring-green-200'
                              : 'bg-red-50 text-red-600 ring-1 ring-red-200'
                          }`}
                        >
                          {p.is_available ? 'Available' : 'Hidden'}
                        </button>
                        <button
                          onClick={() => setDraft(toDraft(p))}
                          className="rounded-full p-2 text-cocoa-800/50 transition-colors hover:bg-cream-200 hover:text-cocoa-800"
                          aria-label={`Edit ${p.name}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => deleteProduct(p)}
                          className="rounded-full p-2 text-cocoa-800/50 transition-colors hover:bg-red-50 hover:text-red-600"
                          aria-label={`Remove ${p.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        )}

        {/* Banners tab */}
        {tab === 'banners' && (
          <div className="mt-8 space-y-6">
            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-cocoa-800/5">
              <h2 className="font-display text-lg font-semibold text-cocoa-800">New banner</h2>
              <div className="mt-4 flex gap-3">
                <input
                  className={inputCls}
                  value={newBanner}
                  onChange={(e) => setNewBanner(e.target.value)}
                  placeholder="e.g. Diwali offer — 10% off all family packs!"
                />
                <button onClick={addBanner} className="btn-gold !px-5 !py-2.5">
                  <Plus className="h-4 w-4" /> Add
                </button>
              </div>
            </div>
            <div className="rounded-3xl bg-white shadow-sm ring-1 ring-cocoa-800/5">
              {banners.length === 0 ? (
                <p className="p-10 text-center text-sm text-cocoa-800/60">No banners yet.</p>
              ) : (
                <ul className="divide-y divide-cocoa-800/5">
                  {banners.map((b) => (
                    <li key={b.id} className="flex items-center gap-4 px-6 py-4">
                      <p className="flex-1 text-sm text-cocoa-800">{b.message}</p>
                      <button
                        onClick={() => toggleBanner(b)}
                        className={`rounded-full px-3 py-1.5 text-[11px] font-semibold ${
                          b.is_active
                            ? 'bg-green-50 text-green-700 ring-1 ring-green-200'
                            : 'bg-cream-200 text-cocoa-800/60'
                        }`}
                      >
                        {b.is_active ? 'Live' : 'Off'}
                      </button>
                      <button
                        onClick={() => deleteBanner(b)}
                        className="rounded-full p-2 text-cocoa-800/50 hover:bg-red-50 hover:text-red-600"
                        aria-label="Delete banner"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* Settings tab */}
        {tab === 'settings' && (
          <div className="mt-8 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-cocoa-800/5">
            <h2 className="font-display text-xl font-semibold text-cocoa-800">
              Contact & Shop Details
            </h2>
            <p className="mt-1 text-xs text-cocoa-800/50">
              These appear on the website for customers. WhatsApp number should include country
              code, e.g. 919876543210.
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="WhatsApp number (with country code)">
                <input
                  className={inputCls}
                  value={settingsForm.whatsapp_number ?? ''}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, whatsapp_number: e.target.value })
                  }
                  placeholder="919876543210"
                />
              </Field>
              <Field label="Phone number">
                <input
                  className={inputCls}
                  value={settingsForm.phone ?? ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                />
              </Field>
              <Field label="Instagram link">
                <input
                  className={inputCls}
                  value={settingsForm.instagram_url ?? ''}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, instagram_url: e.target.value })
                  }
                  placeholder="https://instagram.com/yourshop"
                />
              </Field>
              <Field label="Opening hours">
                <input
                  className={inputCls}
                  value={settingsForm.opening_hours ?? ''}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, opening_hours: e.target.value })
                  }
                  placeholder="Open daily: 10:00 AM – 10:00 PM"
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Shop address">
                  <input
                    className={inputCls}
                    value={settingsForm.address ?? ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                  />
                </Field>
              </div>
            </div>
            <div className="mt-8 flex gap-3">
              <button onClick={saveSettings} disabled={saving} className="btn-gold">
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                Save Details
              </button>
              <button
                onClick={() => setSettingsForm(settings)}
                className="flex items-center gap-2 rounded-full bg-cream-200 px-6 py-3 text-sm font-semibold text-cocoa-800 transition-colors hover:bg-cream-300"
              >
                <RotateCcw className="h-4 w-4" /> Reset
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const inputCls =
  'w-full rounded-2xl border border-cocoa-800/10 bg-cream-50 px-4 py-3 text-sm text-cocoa-800 placeholder:text-cocoa-800/40 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/25';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-cocoa-800/60">
        {label}
      </span>
      {children}
    </label>
  );
}
