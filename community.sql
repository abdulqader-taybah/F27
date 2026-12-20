-- Run once in the dedicated F27 Supabase project. Server-only access.
create table public.f27_members (
 id uuid primary key default gen_random_uuid(), name text not null default '',
 role text not null default 'student' check(role in ('student','moderator','owner')),
 invite text unique, session_hash text unique, valid_until timestamptz,
 active boolean not null default true
);
create table public.f27_posts (
 id uuid primary key default gen_random_uuid(), author uuid references public.f27_members not null,
 channel text not null, body text not null, options jsonb, pinned boolean default false,
 created_at timestamptz not null default now(), closes timestamptz, parent uuid references public.f27_posts on delete cascade
);
create table public.f27_votes (
 poll uuid references public.f27_posts on delete cascade, voter uuid references public.f27_members,
 choice int not null, primary key(poll,voter)
);
create table public.f27_files (
 id uuid primary key default gen_random_uuid(), author uuid references public.f27_members not null,
 channel text not null, title text not null, path text unique not null, bytes int not null check(bytes between 1 and 10000000),
 state text not null default 'pending', expires timestamptz not null default now()+interval '48 hours'
);
create table public.f27_reports (
 id uuid primary key default gen_random_uuid(), author uuid references public.f27_members not null,
 item uuid not null, reason text not null, unique(author,item)
);
do $$ declare t text;
begin
 foreach t in array array['f27_members','f27_posts','f27_votes','f27_files','f27_reports'] loop
 execute format('alter table public.%I enable row level security',t);
 execute format('revoke all on public.%I from anon, authenticated, public',t);
 execute format('grant all on public.%I to service_role',t);
 end loop;
end $$;
create function public.f27_quota() returns trigger language plpgsql set search_path='' as $$
begin
 perform pg_advisory_xact_lock(27027);
 if (select coalesce(sum(bytes),0) from public.f27_files)+new.bytes>900000000 then
 raise exception 'Quota reached'; end if;
 return new;
end $$;
create trigger quota before insert on public.f27_files for each row execute function public.f27_quota();
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
 values('f27-private','f27-private',false,10000000,array['application/pdf','image/jpeg','image/png','image/webp','application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/vnd.openxmlformats-officedocument.presentationml.presentation']);
-- A signed-in database owner can generate a short-lived owner code in SQL Editor.
create schema if not exists f27_admin;
revoke all on schema f27_admin from public, anon, authenticated;
create unique index f27_one_owner on public.f27_members(role) where role='owner';
create function f27_admin.login_code() returns text language plpgsql security invoker set search_path='' as $$
declare secret text:=replace(gen_random_uuid()::text,'-','');
begin
 insert into public.f27_members(name,role,invite,valid_until)
 values('Admin','owner',encode(sha256(convert_to(secret,'utf8')),'hex'),now()+interval '10 minutes')
 on conflict(role) where role='owner' do update set invite=excluded.invite,valid_until=excluded.valid_until,session_hash=null;
 return secret;
end $$;
revoke all on function f27_admin.login_code() from public, anon, authenticated;
