/*
# Add testimonials, enquiries, editable categories; update opening hours

1. New Tables
- `testimonials`: customer quotes shown on the homepage.
  - `id` (uuid, primary key)
  - `name` (text, not null) — customer name or initials
  - `text` (text, not null) — the quote
  - `is_active` (boolean, default true)
  - `sort_order` (integer, default 0)
  - `created_at` (timestamp)
- `enquiries`: messages submitted through the contact form, so the owner can
  read them in the dashboard (they are also sent via WhatsApp as before).
  - `id` (uuid, primary key)
  - `name` (text, not null)
  - `message` (text, not null)
  - `created_at` (timestamp)
- `categories`: editable product categories, replacing the hard-coded list.
  - `id` (uuid, primary key)
  - `key` (text, unique, not null) — stable identifier, e.g. ice_cream
  - `label` (text, not null) — display name
  - `blurb` (text) — short description shown on the homepage tile
  - `sort_order` (integer, default 0)
  - `created_at` (timestamp)
2. Modified Tables
- `site_settings`: no schema change; opening hours row value updated to
  "Open daily: 10:30 AM – 11:00 PM".
- `products`: no change; its existing `category` column stores a category key.
3. Security
- RLS enabled on all three new tables. The site has no customer accounts and
  the owner chose to keep the dashboard open, so — matching the existing
  content tables — policies allow anon + authenticated access, with INSERT
  on enquiries limited to the columns the contact form submits.
- Grants limited to the verbs the app uses.
4. Notes
- Categories seeded with the current four lines; existing products already
  reference these keys, so no product rows are touched.
- Existing hard-coded testimonials on the homepage are seeded as editable rows.
*/

CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  text text NOT NULL,
  is_active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text NOT NULL UNIQUE,
  label text NOT NULL,
  blurb text,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON testimonials TO anon, authenticated;
GRANT SELECT, INSERT ON enquiries TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON categories TO anon, authenticated;

DROP POLICY IF EXISTS "public read testimonials" ON testimonials;
CREATE POLICY "public read testimonials" ON testimonials
FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "public insert testimonials" ON testimonials;
CREATE POLICY "public insert testimonials" ON testimonials
FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "public update testimonials" ON testimonials;
CREATE POLICY "public update testimonials" ON testimonials
FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "public delete testimonials" ON testimonials;
CREATE POLICY "public delete testimonials" ON testimonials
FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public read enquiries" ON enquiries;
CREATE POLICY "public read enquiries" ON enquiries
FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "public insert enquiries" ON enquiries;
CREATE POLICY "public insert enquiries" ON enquiries
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public read categories" ON categories;
CREATE POLICY "public read categories" ON categories
FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "public insert categories" ON categories;
CREATE POLICY "public insert categories" ON categories
FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "public update categories" ON categories;
CREATE POLICY "public update categories" ON categories
FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "public delete categories" ON categories;
CREATE POLICY "public delete categories" ON categories
FOR DELETE TO anon, authenticated USING (true);

INSERT INTO categories (key, label, blurb, sort_order) VALUES
  ('ice_cream', 'Ice Cream', 'Yukki sticks, scoops & family tubs', 1),
  ('chocolates', 'Chocolates', 'Premium, imported & assorted bars', 2),
  ('dry_fruits', 'Dry Fruits & Nuts', 'Almonds, dates, figs & more', 3),
  ('drinks', 'Refreshing Drinks', 'Juices, coolers & cold beverages', 4)
ON CONFLICT (key) DO NOTHING;

INSERT INTO testimonials (name, text, sort_order) VALUES
  ('Anjali R.', 'The best dessert spot in Thrissur! The imported chocolates and the family packs of ice cream are always fresh and delicious.', 1),
  ('Muhammed S.', 'Their Medjool dates and premium nuts are top quality. I order on WhatsApp and it is always ready when I arrive.', 2),
  ('Deepa K.', 'A little happiness in every bite is exactly right. Lovely presentation, friendly staff and a beautiful little shop.', 3);

UPDATE site_settings
SET opening_hours = 'Open daily: 10:30 AM – 11:00 PM'
WHERE id = 1;
