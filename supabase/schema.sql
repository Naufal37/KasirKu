-- ============================================================
-- KasirKu — Schema Supabase (versi tugas proyek)
-- Cara pakai: Supabase → SQL Editor → New query → paste → Run
-- ============================================================

create extension if not exists pgcrypto;

-- ------------------------------------------------------------
-- 1. profiles = data user, nyambung ke auth.users Supabase
--    role: admin | kasir
-- ------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  role text not null default 'kasir' check (role in ('admin', 'kasir')),
  created_at timestamptz not null default now()
);

-- Helper: cek apakah user saat ini admin
-- (dibuat setelah tabel profiles agar valid saat dijalankan)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Otomatis bikin profile kalau ada user baru daftar
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    'kasir'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ------------------------------------------------------------
-- 2. outlet toko (cukup satu, tapi disiapkan)
-- ------------------------------------------------------------
create table if not exists public.outlets (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  address text,
  phone text,
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 3. kategori produk
-- ------------------------------------------------------------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 4. produk
-- ------------------------------------------------------------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories(id) on delete set null,
  sku text unique,
  name text not null,
  price integer not null check (price >= 0),
  stock integer not null default 0 check (stock >= 0),
  min_stock integer not null default 5 check (min_stock >= 0),
  description text,
  image_url text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 5. mutasi stok (dicatat otomatis oleh trigger)
-- ------------------------------------------------------------
create table if not exists public.stock_movements (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  type text not null check (type in ('masuk', 'keluar')),
  qty integer not null check (qty > 0),
  note text,
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 6. transaksi
-- ------------------------------------------------------------
create sequence if not exists public.transaction_no_seq start 1029;

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  no_transaksi text not null unique
    default ('KK-' || lpad(nextval('public.transaction_no_seq')::text, 4, '0')),
  outlet_id uuid references public.outlets(id) on delete set null,
  cashier_id uuid not null references public.profiles(id) on delete restrict,
  subtotal integer not null default 0 check (subtotal >= 0),
  discount integer not null default 0 check (discount >= 0),
  total integer not null default 0 check (total >= 0),
  status text not null default 'lunas' check (status in ('lunas', 'batal')),
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 7. item transaksi
-- ------------------------------------------------------------
create table if not exists public.transaction_items (
  id uuid primary key default gen_random_uuid(),
  transaction_id uuid not null references public.transactions(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete restrict,
  qty integer not null check (qty > 0),
  price integer not null check (price >= 0),
  subtotal integer generated always as (qty * price) stored,
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 8. pembayaran (manual, TANPA gateway asli)
-- ------------------------------------------------------------
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  transaction_id uuid not null unique references public.transactions(id) on delete cascade,
  method text not null check (method in ('Tunai', 'QRIS', 'Transfer')),
  amount_paid integer not null check (amount_paid >= 0),
  change_amount integer not null default 0 check (change_amount >= 0),
  created_at timestamptz not null default now()
);

-- ============================================================
-- TRIGGER
-- ============================================================

-- Stok berkurang saat item dibuat, balik lagi kalau item dihapus.
-- Catatan: untuk ubah qty, hapus item lalu tambah lagi (biar simpel).
create or replace function public.apply_stock_on_item()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    update public.products
       set stock = stock - new.qty
     where id = new.product_id and stock >= new.qty;

    if not found then
      raise exception 'Stok produk tidak cukup';
    end if;

    insert into public.stock_movements (product_id, type, qty, note)
    values (new.product_id, 'keluar', new.qty, 'item transaksi ' || new.transaction_id::text);

    return new;

  elsif tg_op = 'DELETE' then
    update public.products
       set stock = stock + old.qty
     where id = old.product_id;

    insert into public.stock_movements (product_id, type, qty, note)
    values (old.product_id, 'masuk', old.qty, 'hapus item transaksi');

    return old;
  end if;

  return null;
end;
$$;

drop trigger if exists trg_apply_stock on public.transaction_items;
create trigger trg_apply_stock
after insert or delete on public.transaction_items
for each row execute function public.apply_stock_on_item();

-- Subtotal & total transaksi dihitung ulang dari item
create or replace function public.sync_transaction_total()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  target_id uuid;
  sum_item integer;
begin
  target_id := coalesce(new.transaction_id, old.transaction_id);

  select coalesce(sum(subtotal), 0)
    into sum_item
    from public.transaction_items
   where transaction_id = target_id;

  update public.transactions
     set subtotal = sum_item,
         total = greatest(sum_item - discount, 0)
   where id = target_id;

  return coalesce(new, old);
end;
$$;

drop trigger if exists trg_sync_total on public.transaction_items;
create trigger trg_sync_total
after insert or update or delete on public.transaction_items
for each row execute function public.sync_transaction_total();

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
alter table public.profiles enable row level security;
alter table public.outlets enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.stock_movements enable row level security;
alter table public.transactions enable row level security;
alter table public.transaction_items enable row level security;
alter table public.payments enable row level security;

revoke all on all tables in schema public from anon;
grant usage on schema public to authenticated;
grant all on all tables in schema public to authenticated;

-- profiles
drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles
  for select to authenticated
  using (id = auth.uid() or public.is_admin());

drop policy if exists profiles_admin_update on public.profiles;
create policy profiles_admin_update on public.profiles
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- outlets
drop policy if exists outlets_select on public.outlets;
create policy outlets_select on public.outlets
  for select to authenticated using (true);

drop policy if exists outlets_admin_write on public.outlets;
create policy outlets_admin_write on public.outlets
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- categories
drop policy if exists categories_select on public.categories;
create policy categories_select on public.categories
  for select to authenticated using (true);

drop policy if exists categories_admin_write on public.categories;
create policy categories_admin_write on public.categories
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- products
drop policy if exists products_select on public.products;
create policy products_select on public.products
  for select to authenticated using (true);

drop policy if exists products_admin_write on public.products;
create policy products_admin_write on public.products
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- stock_movements (kasir hanya bisa baca; tulis lewat trigger)
drop policy if exists stock_movements_select on public.stock_movements;
create policy stock_movements_select on public.stock_movements
  for select to authenticated using (true);

drop policy if exists stock_movements_admin_write on public.stock_movements;
create policy stock_movements_admin_write on public.stock_movements
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- transactions
drop policy if exists transactions_select on public.transactions;
create policy transactions_select on public.transactions
  for select to authenticated
  using (cashier_id = auth.uid() or public.is_admin());

drop policy if exists transactions_insert on public.transactions;
create policy transactions_insert on public.transactions
  for insert to authenticated
  with check (cashier_id = auth.uid() or public.is_admin());

drop policy if exists transactions_admin_write on public.transactions;
create policy transactions_admin_write on public.transactions
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- transaction_items
drop policy if exists items_select on public.transaction_items;
create policy items_select on public.transaction_items
  for select to authenticated
  using (
    exists (
      select 1 from public.transactions t
      where t.id = transaction_id
        and (t.cashier_id = auth.uid() or public.is_admin())
    )
  );

drop policy if exists items_insert on public.transaction_items;
create policy items_insert on public.transaction_items
  for insert to authenticated
  with check (
    exists (
      select 1 from public.transactions t
      where t.id = transaction_id
        and (t.cashier_id = auth.uid() or public.is_admin())
    )
  );

drop policy if exists items_admin_write on public.transaction_items;
create policy items_admin_write on public.transaction_items
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- payments
drop policy if exists payments_select on public.payments;
create policy payments_select on public.payments
  for select to authenticated
  using (
    exists (
      select 1 from public.transactions t
      where t.id = transaction_id
        and (t.cashier_id = auth.uid() or public.is_admin())
    )
  );

drop policy if exists payments_insert on public.payments;
create policy payments_insert on public.payments
  for insert to authenticated
  with check (
    exists (
      select 1 from public.transactions t
      where t.id = transaction_id
        and (t.cashier_id = auth.uid() or public.is_admin())
    )
  );

drop policy if exists payments_admin_write on public.payments;
create policy payments_admin_write on public.payments
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- ============================================================
-- DATA CONTO (biar langsung mirip UI kamu)
-- ============================================================
insert into public.outlets (name, address, phone)
select 'Kopi Senja', 'Jl. Kemang Raya No. 24, Jakarta Selatan', '021 555 0188'
where not exists (select 1 from public.outlets where name = 'Kopi Senja');

insert into public.categories (name)
select * from (values ('Minuman'), ('Makanan')) as v(name)
where not exists (select 1 from public.categories c where c.name = v.name);

insert into public.products (category_id, sku, name, price, stock, min_stock, description)
select c.id, v.sku, v.name, v.price, v.stock, 5, v.description
from (values
  ('Minuman', 'MNM-KSGA-01', 'Kopi Susu Gula Aren', 18000, 24,
   'Perpaduan espresso pilihan, susu segar, dan gula aren asli.'),
  ('Minuman', 'MNM-MTLA-02', 'Matcha Latte', 22000, 12,
   'Matcha premium dengan susu segar, disajikan creamy.'),
  ('Minuman', 'MNM-TMLT-03', 'Teh Melati', 10000, 32,
   'Seduhan teh melati aromatik yang ringan dan menyegarkan.'),
  ('Makanan', 'MKN-CRST-04', 'Butter Croissant', 16000, 8,
   'Croissant renyah berlapis dengan aroma mentega premium.'),
  ('Makanan', 'MKN-DNCK-05', 'Donat Cokelat', 14000, 5,
   'Donat lembut dengan lapisan cokelat pekat.'),
  ('Minuman', 'MNM-AIRM-06', 'Air Mineral', 6000, 40,
   'Air mineral murni dalam kemasan praktis 600 ml.')
) as v(category_name, sku, name, price, stock, description)
join public.categories c on c.name = v.category_name
where not exists (select 1 from public.products p where p.sku = v.sku);
