/*
# Create ELIXIR KEFI content tables (single-tenant, no sign-in)

1. New Tables
- `products`: the product catalogue.
  - `id` (uuid, primary key)
  - `name` (text, not null) — product name shown to visitors
  - `description` (text) — short product description
  - `category` (text, not null) — one of: ice_cream, chocolates, dry_fruits, drinks
  - `price` (numeric(10,2), null) — current price; left null when the shop has not set one yet
  - `image_url` (text) — optional product photo; falls back to a styled placeholder
  - `is_featured` (boolean, default false) — highlighted on the homepage
  - `is_available` (boolean, default true) — false hides the product from visitors
  - `sort_order` (integer, default 0) — display ordering within a category
  - `created_at` (timestamp)
- `banners`: promotional banner messages.
  - `id` (uuid, primary key)
  - `message` (text, not null)
  - `is_active` (boolean, default true)
  - `sort_order` (integer, default 0)
  - `created_at` (timestamp)
- `site_settings`: one editable row of shop contact details.
  - `id` (integer, primary key, always 1)
  - `whatsapp_number` (text) — digits with country code, e.g. 919876543210
  - `phone` (text)
  - `instagram_url` (text)
  - `address` (text)
  - `opening_hours` (text)
  - `updated_at` (timestamp)
2. Security
- RLS enabled on all three tables.
- This is a single-tenant shop site with no customer accounts: the catalogue,
  banners and contact details are intentionally public, so policies allow
  anonymous read/write for the owner's dashboard (TO anon, authenticated).
- Full CRUD granted to anon + authenticated so the Data API can reach the tables.
3. Notes
- Prices are null until the shop owner enters them; no invented prices.
- Seed data contains category-representative products WITHOUT prices.
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  category text NOT NULL,
  price numeric(10, 2),
  image_url text,
  is_featured boolean NOT NULL DEFAULT false,
  is_available boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS banners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  message text NOT NULL,
  is_active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS site_settings (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  whatsapp_number text,
  phone text,
  instagram_url text,
  address text,
  opening_hours text,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON products TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON banners TO anon, authenticated;
GRANT SELECT, UPDATE ON site_settings TO anon, authenticated;

DROP POLICY IF EXISTS "public read products" ON products;
CREATE POLICY "public read products" ON products
FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "public insert products" ON products;
CREATE POLICY "public insert products" ON products
FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "public update products" ON products;
CREATE POLICY "public update products" ON products
FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "public delete products" ON products;
CREATE POLICY "public delete products" ON products
FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public read banners" ON banners;
CREATE POLICY "public read banners" ON banners
FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "public insert banners" ON banners;
CREATE POLICY "public insert banners" ON banners
FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "public update banners" ON banners;
CREATE POLICY "public update banners" ON banners
FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "public delete banners" ON banners;
CREATE POLICY "public delete banners" ON banners
FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public read settings" ON site_settings;
CREATE POLICY "public read settings" ON site_settings
FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "public update settings" ON site_settings;
CREATE POLICY "public update settings" ON site_settings
FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

INSERT INTO site_settings (id, whatsapp_number, phone, instagram_url, address, opening_hours)
VALUES (1, '', '', '', 'Kalathode, Thrissur, Kerala, India', 'Open daily: 10:00 AM – 10:00 PM')
ON CONFLICT (id) DO NOTHING;

INSERT INTO products (name, description, category, is_featured, sort_order) VALUES
('Yukki Ice Cream Sticks', 'Fun, creamy ice cream sticks in a rainbow of flavours.', 'ice_cream', true, 1),
('Mini Tubs', 'Perfect single-serve tubs for a quick sweet moment.', 'ice_cream', false, 2),
('500 ml Tubs', 'Share a tub of your favourite flavour with friends.', 'ice_cream', false, 3),
('1 Litre Family Packs', 'A litre of happiness for the whole family.', 'ice_cream', false, 4),
('2 Litre Family Packs', 'Big tubs for big celebrations and family nights.', 'ice_cream', false, 5),
('4 Litre Family Packs', 'Party-size packs that keep every guest smiling.', 'ice_cream', false, 6),
('Ice Cream Scoops', 'Fresh scoops, hand-served in cones or cups.', 'ice_cream', true, 7),
('Premium Chocolates', 'Rich, hand-picked premium chocolates for true connoisseurs.', 'chocolates', true, 1),
('Imported Chocolates', 'World-famous chocolate brands, ready to explore.', 'chocolates', false, 2),
('Chocolate Bars', 'Classic bars in milk, dark and nutty varieties.', 'chocolates', false, 3),
('Chocolate Treats', 'Truffles, pralines and little bites of joy.', 'chocolates', false, 4),
('Assorted Collections', 'Curated gift boxes and assorted chocolate platters.', 'chocolates', true, 5),
('Almonds', 'Crunchy, hand-selected premium almonds.', 'dry_fruits', false, 1),
('Cashews', 'Buttery, whole cashews — perfect for snacking.', 'dry_fruits', false, 2),
('Pistachios', 'Roasted and salted pistachios, full of flavour.', 'dry_fruits', false, 3),
('Medjool Dates', 'Soft, caramel-sweet dates of the finest grade.', 'dry_fruits', true, 4),
('Dried Kiwi', 'Tangy-sweet dried kiwi slices.', 'dry_fruits', false, 5),
('Dried Pineapple', 'Golden dried pineapple, naturally sweet.', 'dry_fruits', false, 6),
('Apricots', 'Sun-ripened dried apricots, soft and fruity.', 'dry_fruits', false, 7),
('Figs', 'Sweet, tender dried figs.', 'dry_fruits', false, 8),
('Seeds & Healthy Snacks', 'Roasted seed mixes and healthy snack collections.', 'dry_fruits', false, 9),
('Cold Beverages', 'Chilled, refreshing drinks to beat the Kerala heat.', 'drinks', true, 1),
('Fresh Juices', 'Freshly prepared fruit juices, made to order.', 'drinks', false, 2),
('Refreshing Drinks', 'Mocktails, shakes and coolers for every mood.', 'drinks', false, 3);

INSERT INTO banners (message, sort_order) VALUES
('Grand opening offers — visit us at Kalathode, Thrissur!', 1),
('Ask about our family pack combos on WhatsApp.', 2);
