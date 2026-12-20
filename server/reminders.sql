create table public.f27_push_devices (
 id text primary key check (id ~ '^[a-f0-9]{64}$'),
 token_hash text not null check (token_hash ~ '^[a-f0-9]{64}$'),
 subscription jsonb not null,
 prefs jsonb not null,
 exams jsonb not null default '{}',
 member_hash text,
 lang text not null default 'en',
 updated_at timestamptz not null default now()
);
create table public.f27_push_sent (
 device text not null references public.f27_push_devices(id) on delete cascade,
 event text not null,
 created_at timestamptz not null default now(),
 primary key(device,event)
);
alter table public.f27_push_devices enable row level security;
alter table public.f27_push_sent enable row level security;
revoke all on public.f27_push_devices,public.f27_push_sent from public,anon,authenticated;
grant select,insert,update,delete on public.f27_push_devices,public.f27_push_sent to service_role;
create extension if not exists pg_cron;
create extension if not exists pg_net;
alter table public.f27_push_devices add column created_at timestamptz not null default now();
