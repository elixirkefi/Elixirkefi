/*
# Add flavours to products and set shop WhatsApp number

1. Modified Tables
- `products`: new `flavours` (text) column — a comma-separated list of flavour
  options the owner can edit (e.g. "Vanilla, Chocolate, Mango"). Used to show
  selectable flavour chips on ice cream products. Existing rows keep the value
  NULL, and ice cream products fall back to a standard flavour list.
2. Data
- `site_settings`: sets the shop WhatsApp number to 919746458701 (country code
  91 + 9746458701) so WhatsApp order links work.
3. Security
- No policy changes; the new column is covered by the existing table grants.
*/

ALTER TABLE products ADD COLUMN IF NOT EXISTS flavours text;

UPDATE site_settings
SET whatsapp_number = '919746458701'
WHERE id = 1;
