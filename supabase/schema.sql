-- Portfolio database. Safe to run again: it creates what is missing and changes no content.
create extension if not exists pgcrypto;

create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create table if not exists public.settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);
create table if not exists public.projects (
  slug text primary key check (slug ~ '^[a-z0-9-]{2,60}$'),
  data jsonb not null default '{}'::jsonb,
  sort int not null default 100,
  published boolean not null default true,
  updated_at timestamptz not null default now()
);
create table if not exists public.services (
  id text primary key,
  data jsonb not null default '{}'::jsonb,
  sort int not null default 100,
  published boolean not null default true
);
create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  data jsonb not null default '{}'::jsonb,
  sort int not null default 100,
  published boolean not null default true
);
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  name text not null, phone text, email text, company text, topic text, service_id text, notes text,
  starts_at timestamptz not null, minutes int not null default 30,
  visitor_tz text, lang text,
  status text not null default 'confirmed' check (status in ('confirmed','done','cancelled','no_show')),
  meet_link text,
  created_at timestamptz not null default now()
);
create unique index if not exists bookings_one_per_slot on public.bookings(starts_at) where status <> 'cancelled';
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null, phone text, email text, body text not null, lang text,
  handled boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.views (
  id bigint generated always as identity primary key,
  kind text not null, ref text, lang text, device text,
  created_at timestamptz not null default now()
);
create index if not exists views_created on public.views(created_at);

-- every table locked; reads and writes go through the policies and functions below
alter table public.admins   enable row level security;
alter table public.settings enable row level security;
alter table public.projects enable row level security;
alter table public.services enable row level security;
alter table public.faqs     enable row level security;
alter table public.bookings enable row level security;
alter table public.messages enable row level security;
alter table public.views    enable row level security;

create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

do $$ begin
  -- public reads
  if not exists (select 1 from pg_policies where tablename='settings' and policyname='read public settings') then
    create policy "read public settings" on public.settings for select to anon, authenticated using (key in ('profile','contact','booking','cats','steps'));
  end if;
  if not exists (select 1 from pg_policies where tablename='projects' and policyname='read published projects') then
    create policy "read published projects" on public.projects for select to anon, authenticated using (published or public.is_admin());
  end if;
  if not exists (select 1 from pg_policies where tablename='services' and policyname='read published services') then
    create policy "read published services" on public.services for select to anon, authenticated using (published or public.is_admin());
  end if;
  if not exists (select 1 from pg_policies where tablename='faqs' and policyname='read published faqs') then
    create policy "read published faqs" on public.faqs for select to anon, authenticated using (published or public.is_admin());
  end if;
  -- admin writes
  if not exists (select 1 from pg_policies where tablename='settings' and policyname='admin settings') then
    create policy "admin settings" on public.settings for all to authenticated using (public.is_admin()) with check (public.is_admin());
  end if;
  if not exists (select 1 from pg_policies where tablename='projects' and policyname='admin projects') then
    create policy "admin projects" on public.projects for all to authenticated using (public.is_admin()) with check (public.is_admin());
  end if;
  if not exists (select 1 from pg_policies where tablename='services' and policyname='admin services') then
    create policy "admin services" on public.services for all to authenticated using (public.is_admin()) with check (public.is_admin());
  end if;
  if not exists (select 1 from pg_policies where tablename='faqs' and policyname='admin faqs') then
    create policy "admin faqs" on public.faqs for all to authenticated using (public.is_admin()) with check (public.is_admin());
  end if;
  if not exists (select 1 from pg_policies where tablename='bookings' and policyname='admin bookings') then
    create policy "admin bookings" on public.bookings for all to authenticated using (public.is_admin()) with check (public.is_admin());
  end if;
  if not exists (select 1 from pg_policies where tablename='messages' and policyname='admin messages') then
    create policy "admin messages" on public.messages for all to authenticated using (public.is_admin()) with check (public.is_admin());
  end if;
  if not exists (select 1 from pg_policies where tablename='views' and policyname='admin views') then
    create policy "admin views" on public.views for select to authenticated using (public.is_admin());
  end if;
  if not exists (select 1 from pg_policies where tablename='admins' and policyname='admin sees admins') then
    create policy "admin sees admins" on public.admins for select to authenticated using (public.is_admin());
  end if;
end $$;

-- visitors: busy times only (no names), booking, messages, visit counter
create or replace function public.taken_slots(p_from timestamptz, p_to timestamptz) returns setof timestamptz
language sql stable security definer set search_path = '' as
$$ select starts_at from public.bookings where status <> 'cancelled' and starts_at between p_from and p_to order by 1 $$;

create or replace function public.book_call(p jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  b jsonb; tz text; at timestamptz; loc timestamp; wd text; mins int; ok boolean := false; r jsonb; id uuid;
  recent int;
begin
  select value into b from public.settings where key = 'booking';
  tz := coalesce(b->>'timezone', 'Asia/Dubai');
  at := (p->>'starts_at')::timestamptz;
  mins := coalesce((b->>'minutes')::int, 30);
  if coalesce(trim(p->>'name'), '') = '' or (coalesce(trim(p->>'phone'), '') = '' and coalesce(trim(p->>'email'), '') = '') then raise exception 'missing'; end if;
  if at < now() + make_interval(hours => coalesce((b->>'notice_hours')::int, 12)) or at > now() + make_interval(days => coalesce((b->>'days')::int, 14) + 1) then raise exception 'out_of_range'; end if;
  loc := at at time zone tz;
  if to_char(loc, 'YYYY-MM-DD') = any (select jsonb_array_elements_text(coalesce(b->'off', '[]'::jsonb))) then raise exception 'day_off'; end if;
  wd := extract(dow from loc)::text;
  for r in select * from jsonb_array_elements(coalesce(b->'hours'->wd, '[]'::jsonb)) loop
    if extract(epoch from loc::time)/60 >= (r->>0)::int * 60 and extract(epoch from loc::time)/60 + mins <= (r->>1)::int * 60
       and (extract(epoch from loc::time)/60 - (r->>0)::int * 60)::int % mins = 0 then ok := true; end if;
  end loop;
  if not ok then raise exception 'not_open'; end if;
  select count(*) into recent from public.bookings where created_at > now() - interval '1 hour' and (phone = nullif(trim(p->>'phone'), '') or email = nullif(lower(trim(p->>'email')), ''));
  if recent >= 3 then raise exception 'too_many'; end if;
  begin
    insert into public.bookings(name, phone, email, company, topic, service_id, notes, starts_at, minutes, visitor_tz, lang)
    values (left(trim(p->>'name'), 120), left(nullif(trim(p->>'phone'), ''), 40), left(nullif(lower(trim(p->>'email')), ''), 160), left(p->>'company', 160), left(p->>'topic', 200), left(p->>'service_id', 60), left(p->>'notes', 2000), at, mins, left(p->>'visitor_tz', 60), left(p->>'lang', 4))
    returning bookings.id into id;
  exception when unique_violation then raise exception 'taken';
  end;
  return jsonb_build_object('ok', true, 'id', id);
end $$;

create or replace function public.send_message(p jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  if coalesce(trim(p->>'name'), '') = '' or coalesce(trim(p->>'body'), '') = '' then raise exception 'missing'; end if;
  insert into public.messages(name, phone, email, body, lang) values (left(trim(p->>'name'), 120), left(p->>'phone', 40), left(p->>'email', 160), left(p->>'body', 3000), left(p->>'lang', 4));
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.track(p_kind text, p_ref text, p_lang text, p_device text) returns void
language sql security definer set search_path = '' as
$$ insert into public.views(kind, ref, lang, device)
   select left(p_kind, 20), left(p_ref, 120), left(p_lang, 4), left(p_device, 10)
   where p_kind in ('page','project','video','service','calc','book') $$;

revoke all on function public.taken_slots(timestamptz, timestamptz), public.book_call(jsonb), public.send_message(jsonb), public.track(text, text, text, text) from public;
grant execute on function public.taken_slots(timestamptz, timestamptz), public.book_call(jsonb), public.send_message(jsonb), public.track(text, text, text, text) to anon, authenticated;

-- files: public to read, only the admin uploads
insert into storage.buckets (id, name, public, file_size_limit) values ('media', 'media', true, 52428800)
on conflict (id) do update set public = true;
do $$ begin
  if not exists (select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='admin writes media') then
    create policy "admin writes media" on storage.objects for all to authenticated
      using (bucket_id = 'media' and public.is_admin()) with check (bucket_id = 'media' and public.is_admin());
  end if;
end $$;
