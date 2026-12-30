/*
# Create newsletter_subscribers table

1. New Tables
- `newsletter_subscribers`
  - `id` (uuid, primary key, auto-generated)
  - `email` (text, unique, not null) — subscriber email address
  - `created_at` (timestamptz, defaults to now)
2. Security
- Enable RLS on `newsletter_subscribers`.
- Grant INSERT and SELECT to `anon` + `authenticated` (site has no sign-in; visitors submit the newsletter form as anon).
- INSERT policy allows anyone to subscribe; SELECT policy allows reading (used for confirmation feedback; data is only the submitted email).
3. Notes
- The site is intentionally public and single-tenant (no sign-in), so policies target `anon, authenticated` and use `WITH CHECK (true)`.
*/

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON newsletter_subscribers TO anon, authenticated;

DROP POLICY IF EXISTS "newsletter_select_subscribers" ON newsletter_subscribers;
CREATE POLICY "newsletter_select_subscribers" ON newsletter_subscribers
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "newsletter_insert_subscribers" ON newsletter_subscribers;
CREATE POLICY "newsletter_insert_subscribers" ON newsletter_subscribers
FOR INSERT TO anon, authenticated WITH CHECK (true);
