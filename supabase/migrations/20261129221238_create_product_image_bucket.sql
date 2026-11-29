/*
# Add product image storage bucket

1. Storage
- Creates a public storage bucket `product-images` for product photos uploaded
  from the owner dashboard (bucket is created idempotently).
2. Security
- Allows anonymous read of files in the bucket (visitors view product photos).
- Allows upload/update/delete of files in the bucket so the dashboard can
  manage images. The site has no customer accounts; the dashboard is for the
  shop owner, matching the single-tenant policy of the content tables.
*/

INSERT INTO storage.buckets (id, name, public)
VALUES ('product-images', 'product-images', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "public read product images" ON storage.objects;
CREATE POLICY "public read product images"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'product-images');

DROP POLICY IF EXISTS "public upload product images" ON storage.objects;
CREATE POLICY "public upload product images"
ON storage.objects FOR INSERT
TO anon, authenticated
WITH CHECK (bucket_id = 'product-images');

DROP POLICY IF EXISTS "public update product images" ON storage.objects;
CREATE POLICY "public update product images"
ON storage.objects FOR UPDATE
TO anon, authenticated
USING (bucket_id = 'product-images');

DROP POLICY IF EXISTS "public delete product images" ON storage.objects;
CREATE POLICY "public delete product images"
ON storage.objects FOR DELETE
TO anon, authenticated
USING (bucket_id = 'product-images');
