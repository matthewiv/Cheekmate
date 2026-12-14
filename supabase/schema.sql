-- Pipsqueak shared trips (phase 2). Run in the Supabase SQL editor.
-- Each item is its own row so two people ticking at once never overwrite each other.

create extension if not exists pgcrypto;

create table public.trips (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null default auth.uid() references auth.users on delete cascade,
  share_code text unique not null default encode(gen_random_bytes(16), 'hex'),  -- 128 bits: too many to guess
  meta jsonb not null default '{}'::jsonb,        -- name, type, start, nights, people
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.trip_members (
  trip_id uuid references public.trips on delete cascade,
  user_id uuid references auth.users on delete cascade,
  person_id text,                                  -- which traveller this phone is ("Mia")
  joined_at timestamptz not null default now(),
  primary key (trip_id, user_id)
);

create table public.trip_items (
  id text primary key,
  trip_id uuid not null references public.trips on delete cascade,
  data jsonb not null,                             -- name, kit, who, qty, last
  stage text not null default 'pack',              -- get | pack | packed
  verdict text,                                    -- used | no
  updated_by uuid default auth.uid(),
  updated_at timestamptz not null default now()
);
create index on public.trip_items (trip_id);

create or replace function public.is_member(t uuid) returns boolean
language sql security definer stable set search_path = public as $$
  select exists (select 1 from trip_members where trip_id = t and user_id = auth.uid())
      or exists (select 1 from trips where id = t and owner = auth.uid());
$$;

alter table public.trips enable row level security;
alter table public.trip_members enable row level security;
alter table public.trip_items enable row level security;

create policy "members read trips" on public.trips for select using (public.is_member(id));
create policy "owner writes trips" on public.trips for all using (owner = auth.uid()) with check (owner = auth.uid());
create policy "members read members" on public.trip_members for select using (public.is_member(trip_id));
create policy "members read items" on public.trip_items for select using (public.is_member(trip_id));
create policy "members write items" on public.trip_items for all using (public.is_member(trip_id)) with check (public.is_member(trip_id));

-- Join with the code from a share link.
create or replace function public.join_trip(code text, person text default null) returns uuid
language plpgsql security definer set search_path = public as $$
declare t uuid;
begin
  select id into t from trips where share_code = code;
  if t is null then raise exception 'Trip not found'; end if;
  insert into trip_members (trip_id, user_id, person_id) values (t, auth.uid(), person)
  on conflict (trip_id, user_id) do update set person_id = excluded.person_id;
  return t;
end $$;

-- Live updates
alter publication supabase_realtime add table public.trip_items, public.trips;
