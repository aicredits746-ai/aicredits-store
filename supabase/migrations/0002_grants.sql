-- AI Credit Shop — table privileges
-- Newer Supabase projects don't auto-grant the API roles access to tables in `public`.
-- These grants only open the door; row-level security (from 0001) still decides which rows each role sees.
-- Run in Supabase: Dashboard → SQL Editor → paste → Run. Safe to run more than once.

grant usage on schema public to anon, authenticated;

-- Visitors (anon): read platforms + price-free product columns, submit waitlist & leads.
grant select on public.providers to anon;

revoke select on public.products from anon;
grant select (id, slug, provider_id, title, credit_label, description, validity, badge, coming_soon, active, sort, created_at, updated_at)
  on public.products to anon;

grant insert on public.waitlist to anon;
grant insert on public.leads to anon;

-- Logged-in users (authenticated): full table access, limited to admins by RLS policies.
grant select, insert, update, delete on
  public.providers,
  public.products,
  public.inventory,
  public.orders,
  public.waitlist,
  public.leads
to authenticated;
grant select on public.admins to authenticated;

-- Functions
grant execute on function public.product_stock() to anon, authenticated;
grant execute on function public.is_admin() to anon, authenticated;
