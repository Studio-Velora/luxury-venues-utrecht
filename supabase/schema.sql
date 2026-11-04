-- Luxury Venues Utrecht — run once in the Supabase SQL editor.
-- Safe to re-run: every statement is idempotent.
-- The three tables already exist; this adds grants, row-level security,
-- the policies the website needs, a profile trigger and self-service account deletion.

create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  phone text,
  company text,
  created_at timestamptz default now()
);

create table if not exists public.bookings (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade,
  event_type text not null,
  event_date date not null,
  hall text not null,
  guest_count integer,
  catering boolean default false,
  decoration boolean default false,
  av_equipment boolean default false,
  notes text,
  status text default 'aanvraag',
  created_at timestamptz default now()
);

create table if not exists public.contracts (
  id uuid default gen_random_uuid() primary key,
  booking_id uuid references public.bookings on delete cascade,
  user_id uuid references auth.users on delete cascade,
  title text not null,
  pdf_url text,
  signed boolean default false,
  created_at timestamptz default now()
);

grant select, insert, update on public.profiles to authenticated;
grant select, insert, update on public.bookings to authenticated;
grant select, update on public.contracts to authenticated;
grant all on public.profiles, public.bookings, public.contracts to service_role;

alter table public.profiles enable row level security;
alter table public.bookings enable row level security;
alter table public.contracts enable row level security;

-- Profiles: read, create and update only your own row
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles for select to authenticated using (auth.uid() = id);
drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own" on public.profiles for insert to authenticated with check (auth.uid() = id);
drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

-- Bookings: read your own, create requests for yourself (status must be 'aanvraag')
drop policy if exists "bookings_select_own" on public.bookings;
create policy "bookings_select_own" on public.bookings for select to authenticated using (auth.uid() = user_id);
drop policy if exists "bookings_insert_own" on public.bookings;
create policy "bookings_insert_own" on public.bookings for insert to authenticated
  with check (auth.uid() = user_id and coalesce(status, 'aanvraag') = 'aanvraag');
drop policy if exists "bookings_update_own" on public.bookings;
create policy "bookings_update_own" on public.bookings for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Contracts: read your own (contracts are created by staff with the service role)
drop policy if exists "contracts_select_own" on public.contracts;
create policy "contracts_select_own" on public.contracts for select to authenticated using (auth.uid() = user_id);
drop policy if exists "contracts_update_own" on public.contracts;
create policy "contracts_update_own" on public.contracts for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Customers may not change booking status or contract signing themselves
create or replace function public.protect_staff_columns()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if auth.role() = 'authenticated' then
    if tg_table_name = 'bookings' then
      new.status := old.status;
    elsif tg_table_name = 'contracts' then
      new.signed := old.signed;
      new.pdf_url := old.pdf_url;
    end if;
  end if;
  return new;
end $$;

drop trigger if exists bookings_protect on public.bookings;
create trigger bookings_protect before update on public.bookings for each row execute function public.protect_staff_columns();
drop trigger if exists contracts_protect on public.contracts;
create trigger contracts_protect before update on public.contracts for each row execute function public.protect_staff_columns();

-- Create a profile automatically on sign-up (name and phone from sign-up form)
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, phone)
  values (new.id, new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'phone')
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Let a signed-in user delete their own account (cascades to profile, bookings, contracts)
create or replace function public.delete_own_account()
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then
    raise exception 'not authenticated';
  end if;
  delete from auth.users where id = auth.uid();
end $$;

revoke all on function public.delete_own_account() from public, anon;
grant execute on function public.delete_own_account() to authenticated;
