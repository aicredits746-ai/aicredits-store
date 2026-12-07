-- AI Credit Shop — initial schema
-- Run this in Supabase: Dashboard → SQL Editor → paste → Run.

create extension if not exists pgcrypto;

-- ───────────────────────── Enums ─────────────────────────
do $$ begin
  create type inventory_status as enum ('available', 'reserved', 'sold', 'replaced', 'disabled');
exception when duplicate_object then null; end $$;

do $$ begin
  create type order_status as enum ('pending', 'paid', 'delivered', 'refunded', 'cancelled');
exception when duplicate_object then null; end $$;

-- ───────────────────────── Tables ─────────────────────────
create table if not exists public.admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  email      text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.providers (
  id          text primary key,                 -- 'aws', 'gcp', ...
  name        text not null,                    -- 'Amazon Web Services'
  short       text not null,                    -- 'AWS'
  tagline     text not null default '',
  description text not null default '',
  color       text not null default '#c8ff4d',
  coming_soon boolean not null default false,
  active      boolean not null default true,
  sort        int not null default 0,
  created_at  timestamptz not null default now()
);

create table if not exists public.products (
  id           uuid primary key default gen_random_uuid(),
  provider_id  text not null references public.providers (id) on update cascade,
  slug         text not null,                   -- URL part, e.g. '25k-credits' → /credits/aws/25k-credits
  title        text not null,                   -- 'AWS Credit Account'
  credit_label text not null,                   -- '$1,000'
  description  text not null default '',
  price        numeric(12, 2) not null check (price >= 0),
  compare_at   numeric(12, 2) check (compare_at is null or compare_at >= 0),
  validity     text not null default '',
  badge        text,
  coming_soon  boolean not null default false,  -- shown with "Notify me" instead of Buy
  active       boolean not null default true,
  sort         int not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create index if not exists products_provider_idx on public.products (provider_id);
create unique index if not exists products_provider_slug_idx on public.products (provider_id, slug);

-- One row per deliverable item (credit code, account login, etc.)
create table if not exists public.inventory (
  id         uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  secret     text not null,                     -- what the customer receives
  status     inventory_status not null default 'available',
  order_id   uuid,
  note       text,
  created_at timestamptz not null default now(),
  sold_at    timestamptz
);
create index if not exists inventory_product_status_idx on public.inventory (product_id, status);

create table if not exists public.orders (
  id               uuid primary key default gen_random_uuid(),
  email            text not null,
  product_id       uuid not null references public.products (id),
  amount_usd       numeric(12, 2) not null,
  crypto_currency  text,                        -- 'USDT (TRC20)', 'USDT (BEP20)', 'USDT (ERC20)'
  payment_provider text,                        -- 'manual', 'nowpayments', ...
  payment_id       text,
  tx_hash          text,
  status           order_status not null default 'pending',
  inventory_id     uuid references public.inventory (id),
  notes            text,
  created_at       timestamptz not null default now(),
  paid_at          timestamptz,
  delivered_at     timestamptz
);
create index if not exists orders_status_idx on public.orders (status, created_at desc);

alter table public.inventory
  drop constraint if exists inventory_order_fk,
  add constraint inventory_order_fk foreign key (order_id) references public.orders (id) on delete set null;

create table if not exists public.waitlist (
  id          uuid primary key default gen_random_uuid(),
  email       text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  provider_id text not null references public.providers (id) on update cascade,
  product_id  uuid references public.products (id) on delete cascade,  -- null = whole platform
  created_at  timestamptz not null default now(),
  unique nulls not distinct (email, provider_id, product_id)
);

-- Leads: bulk / custom quote requests and restock-alert sign-ups
create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  kind        text not null check (kind in ('quote', 'alerts')),
  name        text,
  email       text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  telegram    text,
  platform    text,
  amount      text,
  message     text check (char_length(message) <= 2000),
  source      text,                               -- page the lead came from
  status      text not null default 'new' check (status in ('new', 'contacted', 'won', 'lost')),
  created_at  timestamptz not null default now()
);
create index if not exists leads_created_idx on public.leads (created_at desc);

-- ───────────────────────── Helpers ─────────────────────────
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

drop trigger if exists products_touch on public.products;
create trigger products_touch before update on public.products
  for each row execute function public.touch_updated_at();

-- Public availability: in stock yes/no only — never counts, prices or secrets
drop function if exists public.product_stock();
create or replace function public.product_stock()
returns table (product_id uuid, in_stock boolean)
language sql stable security definer set search_path = public as $$
  select p.id, exists (select 1 from public.inventory i where i.product_id = p.id and i.status = 'available')
  from public.products p
  where p.active;
$$;
grant execute on function public.product_stock() to anon, authenticated;

-- Admin-only per-product inventory counts (all products, incl. hidden)
create or replace function public.inventory_summary()
returns table (product_id uuid, available bigint, sold bigint, disabled bigint)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not authorized'; end if;
  return query
    select p.id,
           count(i.id) filter (where i.status = 'available'),
           count(i.id) filter (where i.status = 'sold'),
           count(i.id) filter (where i.status = 'disabled')
    from public.products p
    left join public.inventory i on i.product_id = p.id
    group by p.id;
end $$;
revoke execute on function public.inventory_summary() from public, anon;
grant execute on function public.inventory_summary() to authenticated;

-- Admin dashboard totals
create or replace function public.admin_stats()
returns table (revenue numeric, orders_total bigint, awaiting bigint, waitlist bigint, new_leads bigint)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not authorized'; end if;
  return query select
    coalesce((select sum(amount_usd) from public.orders where status in ('paid', 'delivered')), 0),
    (select count(*) from public.orders),
    (select count(*) from public.orders where status in ('pending', 'paid')),
    (select count(*) from public.waitlist),
    (select count(*) from public.leads where status = 'new');
end $$;
revoke execute on function public.admin_stats() from public, anon;
grant execute on function public.admin_stats() to authenticated;

-- Atomically assign one available item to an order and mark it delivered.
-- Used by the admin panel now, and by the payment webhook later.
create or replace function public.fulfill_order(p_order_id uuid)
returns uuid language plpgsql security definer set search_path = public as $$
declare
  v_order  public.orders;
  v_item   uuid;
begin
  if not public.is_admin() and coalesce(auth.role(), '') <> 'service_role' then
    raise exception 'not authorized';
  end if;

  select * into v_order from public.orders where id = p_order_id for update;
  if not found then raise exception 'order not found'; end if;
  if v_order.inventory_id is not null then return v_order.inventory_id; end if;

  select id into v_item from public.inventory
   where product_id = v_order.product_id and status = 'available'
   order by created_at
   for update skip locked
   limit 1;
  if v_item is null then raise exception 'out of stock'; end if;

  update public.inventory set status = 'sold', order_id = p_order_id, sold_at = now() where id = v_item;
  update public.orders
     set inventory_id = v_item, status = 'delivered',
         paid_at = coalesce(paid_at, now()), delivered_at = now()
   where id = p_order_id;
  return v_item;
end $$;
revoke execute on function public.fulfill_order(uuid) from public, anon;
grant execute on function public.fulfill_order(uuid) to authenticated, service_role;

-- Replacement guarantee: mark the delivered item as 'replaced' and deliver a fresh one, atomically.
create or replace function public.replace_order_item(p_order_id uuid)
returns uuid language plpgsql security definer set search_path = public as $$
declare
  v_old uuid;
begin
  if not public.is_admin() and coalesce(auth.role(), '') <> 'service_role' then
    raise exception 'not authorized';
  end if;
  select inventory_id into v_old from public.orders where id = p_order_id for update;
  if not found then raise exception 'order not found'; end if;
  if v_old is not null then
    update public.inventory set status = 'replaced' where id = v_old;
    update public.orders set inventory_id = null where id = p_order_id;
  end if;
  return public.fulfill_order(p_order_id);
end $$;
revoke execute on function public.replace_order_item(uuid) from public, anon;
grant execute on function public.replace_order_item(uuid) to authenticated, service_role;

-- ───────────────────────── Row Level Security ─────────────────────────
alter table public.admins    enable row level security;
alter table public.providers enable row level security;
alter table public.products  enable row level security;
alter table public.inventory enable row level security;
alter table public.orders    enable row level security;
alter table public.waitlist  enable row level security;
alter table public.leads     enable row level security;

-- admins: an admin can see the admin list; changes only via SQL editor
drop policy if exists admins_read on public.admins;
create policy admins_read on public.admins for select using (public.is_admin());

-- providers & products: public can read active rows, admins can do anything
drop policy if exists providers_public_read on public.providers;
create policy providers_public_read on public.providers for select using (active or public.is_admin());
drop policy if exists providers_admin_write on public.providers;
create policy providers_admin_write on public.providers for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists products_public_read on public.products;
create policy products_public_read on public.products for select using (active or public.is_admin());
drop policy if exists products_admin_write on public.products;
create policy products_admin_write on public.products for all using (public.is_admin()) with check (public.is_admin());

-- Prices are private: anonymous visitors can only read the public product columns.
revoke select on public.products from anon;
grant select (id, slug, provider_id, title, credit_label, description, validity, badge, coming_soon, active, sort, created_at, updated_at)
  on public.products to anon;

-- inventory & orders: admins only
drop policy if exists inventory_admin on public.inventory;
create policy inventory_admin on public.inventory for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists orders_admin on public.orders;
create policy orders_admin on public.orders for all using (public.is_admin()) with check (public.is_admin());

-- waitlist: anyone can join, only admins can read/delete
drop policy if exists waitlist_insert on public.waitlist;
create policy waitlist_insert on public.waitlist for insert to anon, authenticated with check (true);
drop policy if exists waitlist_admin on public.waitlist;
create policy waitlist_admin on public.waitlist for all using (public.is_admin()) with check (public.is_admin());

-- leads: anyone can submit (new leads only), only admins can read/update/delete
drop policy if exists leads_insert on public.leads;
create policy leads_insert on public.leads for insert to anon, authenticated with check (status = 'new');
drop policy if exists leads_admin on public.leads;
create policy leads_admin on public.leads for all using (public.is_admin()) with check (public.is_admin());

-- ───────────────────────── Seed data ─────────────────────────
insert into public.providers (id, name, short, tagline, description, color, coming_soon, sort) values
  ('aws',    'Amazon Web Services', 'AWS',    'EC2, S3, Bedrock, Lambda & more', 'Ready-to-use AWS credit accounts loaded with $1K to $25K — run EC2, S3, Bedrock and Lambda for a fraction of list price.', '#ffb547', false, 1),
  ('gcp',    'Google Cloud',        'GCP',    'Compute, Vertex AI, BigQuery',    'Google Cloud credit accounts for Vertex AI, BigQuery, GKE and Compute Engine — from $1K up to $10K.', '#3ec5ff', false, 2),
  ('azure',  'Microsoft Azure',     'Azure',  'VMs, Azure OpenAI, Functions',    'High-value Azure credit accounts with $25K and $100K — run VMs, Azure OpenAI and Functions at scale.', '#4d8bff', false, 3),
  ('openai', 'OpenAI',              'OpenAI', 'API credits for GPT models',      'OpenAI credit accounts preloaded with API credits for GPT, embeddings, images and realtime models.', '#2ee6b8', false, 4),
  ('mongodb','MongoDB Atlas',       'MongoDB','Atlas clusters, Search, Vector Search', 'MongoDB Atlas credits for dedicated and serverless clusters, Atlas Search, Vector Search and backups — on AWS, Google Cloud or Azure.', '#00ed64', false, 5),
  ('claude', 'Claude',              'Claude', 'Anthropic API credits',           'Claude API credit accounts are on the way. Join the waitlist to get notified at launch.', '#ff8a5c', true, 6)
on conflict (id) do nothing;

insert into public.products (provider_id, slug, title, credit_label, price, compare_at, validity, badge, coming_soon, sort)
select * from (values
  ('aws', '1k-credits', 'AWS Credit Account',          '$1,000',    149.00,  199.00, '12 months', null,          false, 1),
  ('aws', '5k-credits', 'AWS Credit Account',          '$5,000',    549.00,  699.00, '12 months', 'Best seller', false, 2),
  ('aws', '10k-credits', 'AWS Credit Account',          '$10,000',   999.00, 1299.00, '12 months', null,          false, 3),
  ('aws', '25k-credits', 'AWS Credit Account',          '$25,000',  2199.00, 2899.00, '12 months', 'Best value',  false, 4),
  ('aws', 'indian-new-sor', 'Indian AWS Account',       'New SOR',     99.00,    null, '',          'India',       false, 5),
  ('aws', 'indian-legacy-sor', 'Indian AWS Account',    'Legacy SOR', 149.00,    null, '',          'Limited',     false, 6),
  ('azure', '25k-credits', 'Azure Credit Account',        '$25,000',  2299.00, 2999.00, '12 months', null,          false, 1),
  ('azure', '100k-credits', 'Azure Credit Account',        '$100,000', 7999.00, 9999.00, '12 months', 'Enterprise',  false, 2),
  ('azure', '350k-credits', 'Azure Credit Account',        '$350,000',    0.00,    null, '12 months', null,          true,  3),
  ('gcp', '1k-credits', 'Google Cloud Credit Account', '$1,000',    139.00,  179.00, '12 months', null,          false, 1),
  ('gcp', '5k-credits', 'Google Cloud Credit Account', '$5,000',    499.00,  649.00, '12 months', null,          false, 2),
  ('gcp', '10k-credits', 'Google Cloud Credit Account', '$10,000',   899.00, 1199.00, '12 months', null,          false, 3),
  ('openai', '500-credits', 'OpenAI Credit Account',       '$500',       99.00,  129.00, '6 months',  null,          false, 1),
  ('openai', '2500-credits', 'OpenAI Credit Account',       '$2,500',    449.00,  599.00, '6 months',  'Popular',     false, 2),
  ('mongodb', '1k-credits', 'MongoDB Atlas Credit Account', '$1,000',  129.00,  169.00, '12 months', null,          false, 1),
  ('mongodb', '5k-credits', 'MongoDB Atlas Credit Account', '$5,000',  549.00,  699.00, '12 months', 'Popular',     false, 2),
  ('mongodb', '10k-credits', 'MongoDB Atlas Credit Account', '$10,000', 999.00, 1299.00, '12 months', null,         false, 3)
) as v(provider_id, slug, title, credit_label, price, compare_at, validity, badge, coming_soon, sort)
where not exists (select 1 from public.products);
