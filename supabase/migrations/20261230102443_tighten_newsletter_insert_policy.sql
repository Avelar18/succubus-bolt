/*
# Tighten newsletter INSERT policy with server-side e-mail validation

1. Modified policies
- `newsletter_insert_subscribers` on `public.newsletter_subscribers`:
  replaces the always-true WITH CHECK with a server-side validation that
  only accepts a well-formed e-mail address (basic RFC-style pattern).
  This addresses the `rls_policy_always_true` security lint while keeping
  the public single-tenant newsletter signup working (site has no sign-in,
  visitors subscribe as anon).
2. Security
- No new tables; RLS stays enabled; grants unchanged.
*/

DROP POLICY IF EXISTS "newsletter_insert_subscribers" ON newsletter_subscribers;

CREATE POLICY "newsletter_insert_subscribers" ON newsletter_subscribers
FOR INSERT TO anon, authenticated
WITH CHECK (email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$');
