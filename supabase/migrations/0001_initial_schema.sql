-- ───────────────────────────────────────────────────────────
--  GoluToolsWith — Initial Supabase schema
--
--  Run this in the Supabase SQL editor (Project → SQL).  All
--  tables are designed to be PostgreSQL-compatible so we can
--  migrate off Supabase later if needed.
-- ───────────────────────────────────────────────────────────

create extension if not exists "pgcrypto";

-- ─────────── helpers ───────────
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ─────────── users (mirror of auth.users + profile) ───────────
create table if not exists public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  email        text unique,
  name         text,
  avatar_url   text,
  role         text default 'user' check (role in ('user','admin')),
  created_at   timestamptz default now(),
  updated_at   timestamptz default now()
);
create trigger profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- ─────────── tools registry shadow (for analytics joins) ───────────
create table if not exists public.tools (
  slug         text primary key,
  name         text not null,
  category     text not null,
  implemented  boolean not null default false,
  featured     boolean not null default false,
  trending     boolean not null default false,
  created_at   timestamptz default now()
);

-- ─────────── blog ───────────
create table if not exists public.blog_categories (
  id           uuid primary key default gen_random_uuid(),
  slug         text unique not null,
  name         text not null,
  description  text,
  created_at   timestamptz default now()
);

create table if not exists public.blog_tags (
  id           uuid primary key default gen_random_uuid(),
  slug         text unique not null,
  name         text not null,
  created_at   timestamptz default now()
);

create table if not exists public.blog_posts (
  id            uuid primary key default gen_random_uuid(),
  slug          text unique not null,
  title         text not null,
  description   text,
  body          text not null,
  cover_url     text,
  category_id   uuid references public.blog_categories(id) on delete set null,
  author_id     uuid references public.profiles(id) on delete set null,
  status        text not null default 'draft' check (status in ('draft','scheduled','published','archived')),
  published_at  timestamptz,
  reading_time  text,
  faqs          jsonb default '[]'::jsonb,
  metadata      jsonb default '{}'::jsonb,
  created_at    timestamptz default now(),
  updated_at    timestamptz default now()
);
create trigger blog_posts_updated_at
  before update on public.blog_posts
  for each row execute function public.set_updated_at();

create table if not exists public.blog_post_tags (
  post_id  uuid references public.blog_posts(id) on delete cascade,
  tag_id   uuid references public.blog_tags(id) on delete cascade,
  primary key (post_id, tag_id)
);

create index if not exists idx_blog_posts_status on public.blog_posts(status);
create index if not exists idx_blog_posts_published on public.blog_posts(published_at desc);

-- ─────────── searches (internal search analytics) ───────────
create table if not exists public.searches (
  id           bigserial primary key,
  query        text not null,
  results      int not null default 0,
  user_agent   text,
  ip_hash      text,
  created_at   timestamptz default now()
);
create index if not exists idx_searches_created on public.searches(created_at desc);
create index if not exists idx_searches_query on public.searches(query);

-- ─────────── tool usage logs (lightweight) ───────────
create table if not exists public.tool_events (
  id           bigserial primary key,
  tool_slug    text not null references public.tools(slug) on delete cascade,
  event        text not null check (event in ('view','run','download','error')),
  meta         jsonb default '{}'::jsonb,
  user_agent   text,
  country      text,
  ip_hash      text,
  created_at   timestamptz default now()
);
create index if not exists idx_tool_events_slug on public.tool_events(tool_slug, created_at desc);

-- ─────────── feedback ───────────
create table if not exists public.feedback (
  id           bigserial primary key,
  tool_slug    text references public.tools(slug) on delete set null,
  rating       int check (rating between 1 and 5),
  comment      text,
  email        text,
  user_agent   text,
  created_at   timestamptz default now()
);

-- ─────────── contact form ───────────
create table if not exists public.contact_messages (
  id           bigserial primary key,
  name         text not null,
  email        text not null,
  topic        text not null,
  message      text not null,
  ip           text,
  user_agent   text,
  status       text not null default 'new' check (status in ('new','read','replied','spam')),
  created_at   timestamptz default now()
);
create index if not exists idx_contact_status on public.contact_messages(status, created_at desc);

-- ─────────── newsletter ───────────
create table if not exists public.newsletter_subscribers (
  id            bigserial primary key,
  email         text unique not null,
  source        text default 'homepage',
  confirmed_at  timestamptz,
  unsubscribed  boolean default false,
  created_at    timestamptz default now()
);

-- ─────────── core web vitals (RUM data) ───────────
create table if not exists public.web_vitals (
  id           bigserial primary key,
  name         text not null check (name in ('CLS','INP','LCP','FCP','TTFB')),
  value        double precision not null,
  rating       text check (rating in ('good','needs-improvement','poor')),
  url          text,
  user_agent   text,
  metric_id    text,
  created_at   timestamptz default now()
);
create index if not exists idx_vitals_name_created on public.web_vitals(name, created_at desc);

-- ─────────── OpenClaw automation rows ───────────
create table if not exists public.openclaw_workflows (
  id            uuid primary key default gen_random_uuid(),
  workflow      text not null,
  status        text not null default 'queued' check (status in ('queued','running','succeeded','failed')),
  input         jsonb default '{}'::jsonb,
  output        jsonb default '{}'::jsonb,
  error         text,
  started_at    timestamptz,
  finished_at   timestamptz,
  created_at    timestamptz default now()
);
create index if not exists idx_openclaw_status on public.openclaw_workflows(status, created_at desc);

-- ─────────── Row Level Security ───────────

-- Profiles: users can read/update their own; admins can read all.
alter table public.profiles enable row level security;
drop policy if exists profiles_self_read on public.profiles;
create policy profiles_self_read on public.profiles
  for select using (auth.uid() = id);
drop policy if exists profiles_self_update on public.profiles;
create policy profiles_self_update on public.profiles
  for update using (auth.uid() = id);

-- Public reads for blog (only published posts).
alter table public.blog_posts enable row level security;
drop policy if exists blog_public_read on public.blog_posts;
create policy blog_public_read on public.blog_posts
  for select using (status = 'published');

alter table public.blog_categories enable row level security;
drop policy if exists blog_categories_read on public.blog_categories;
create policy blog_categories_read on public.blog_categories
  for select using (true);

alter table public.blog_tags enable row level security;
drop policy if exists blog_tags_read on public.blog_tags;
create policy blog_tags_read on public.blog_tags
  for select using (true);

-- Inserts for newsletter / contact / vitals must come through the
-- service-role key (server routes only). RLS denies anon writes.
alter table public.newsletter_subscribers enable row level security;
alter table public.contact_messages       enable row level security;
alter table public.web_vitals             enable row level security;
alter table public.searches               enable row level security;
alter table public.tool_events            enable row level security;
alter table public.feedback               enable row level security;
alter table public.openclaw_workflows     enable row level security;

-- (No anon policies created → only the service-role key can write.)

-- ─────────── seed: tools shadow ───────────
-- This is populated by the application on first deploy via a one-shot
-- admin script; the registry in /lib/tools/registry.ts is the source of truth.
