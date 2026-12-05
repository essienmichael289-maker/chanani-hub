-- Chanani Hub database foundation.
-- Run only in a new Supabase project after reviewing the schema.
create extension if not exists pgcrypto;

create type public.admin_role as enum ('super_admin');
create type public.order_status as enum ('pending','paid','processing','shipped','completed','cancelled','refunded');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role public.admin_role,
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  category text not null check (category in ('Heels','Shoes','Slippers','Sandals')),
  price_pesewas integer not null check (price_pesewas >= 0),
  image_urls text[] not null default '{}',
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  size text not null,
  colour text not null,
  sku text unique,
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  unique(product_id, size, colour)
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  customer_email text,
  customer_phone text not null,
  delivery_address text not null,
  status public.order_status not null default 'pending',
  total_pesewas integer not null check (total_pesewas >= 0),
  paystack_reference text unique,
  created_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  variant_id uuid references public.product_variants(id),
  product_name text not null,
  size text not null,
  colour text not null,
  quantity integer not null check (quantity > 0),
  unit_price_pesewas integer not null check (unit_price_pesewas >= 0)
);

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- Public visitors can read published products and their variants.
create policy "Public can view published products" on public.products
for select using (is_published = true);
create policy "Public can view variants for published products" on public.product_variants
for select using (exists (select 1 from public.products p where p.id = product_id and p.is_published = true));

-- Admin access is deliberately not granted by a client-controlled role field.
-- Add hardened admin policies only after creating both trusted auth users and
-- assigning their profiles through the Supabase SQL editor/service role.
-- Never expose the Supabase service-role key in browser code.
