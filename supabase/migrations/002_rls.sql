alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.product_variants enable row level security;
alter table public.customers enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.banners enable row level security;
alter table public.store_settings enable row level security;

create policy "public can read active categories" on public.categories for select using (true);
create policy "public can read active products" on public.products for select using (status='active');
create policy "public can read product images" on public.product_images for select using (true);
create policy "public can read product variants" on public.product_variants for select using (true);
create policy "public can read active banners" on public.banners for select using (active=true);
create policy "public can read store settings" on public.store_settings for select using (true);

-- Customer order insertion is intentionally handled through a server route.
-- For production, add a dedicated server-side order function or narrow INSERT policies.
-- Admin write policies should be tied to an explicit admin role/profile table.

create table if not exists public.admin_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'admin' check (role in ('admin','staff')),
  created_at timestamptz not null default now()
);

alter table public.admin_profiles enable row level security;

create or replace function public.is_admin()
returns boolean
language sql stable security definer
set search_path=public
as $$
  select exists(select 1 from public.admin_profiles where user_id = auth.uid());
$$;

create policy "admins read customers" on public.customers for select using (public.is_admin());
create policy "admins manage categories" on public.categories for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage products" on public.products for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage product images" on public.product_images for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage variants" on public.product_variants for all using (public.is_admin()) with check (public.is_admin());
create policy "admins read orders" on public.orders for select using (public.is_admin());
create policy "admins update orders" on public.orders for update using (public.is_admin()) with check (public.is_admin());
create policy "admins manage banners" on public.banners for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage settings" on public.store_settings for all using (public.is_admin()) with check (public.is_admin());