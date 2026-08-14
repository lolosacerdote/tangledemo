-- Tangle DB schema (spec §9) — exact DDL

-- USERS
create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique check (char_length(username) between 3 and 20),
  full_name text not null,
  avatar_url text,
  created_at timestamptz not null default now()
);

-- GROUPS
create table if not exists public.groups (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 40),
  description text default '' check (char_length(description) <= 160),
  image_url text,
  created_at timestamptz not null default now(),
  creator_id uuid not null references public.users(id) on delete restrict
);
create index on public.groups (creator_id);
create index on public.groups (created_at desc);

-- MEMBERS
create table if not exists public.members (
  user_id uuid not null references public.users(id) on delete cascade,
  group_id uuid not null references public.groups(id) on delete cascade,
  role text not null check (role in ('admin','member')),
  joined_at timestamptz not null default now(),
  primary key (user_id, group_id)
);
create index on public.members (group_id);
create index on public.members (user_id);

-- POSTS
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.groups(id) on delete cascade,
  author_id uuid not null references public.users(id) on delete set null,
  content text not null check (char_length(content) between 1 and 1000),
  image_url text,
  created_at timestamptz not null default now()
);
create index on public.posts (group_id, created_at desc);

-- EVENTS
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.groups(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 80),
  description text default '' check (char_length(description) <= 1000),
  date date not null,
  time time,
  location text,
  created_by uuid not null references public.users(id) on delete set null,
  created_at timestamptz not null default now()
);
create index on public.events (group_id, date asc, time asc nulls last);

-- OPTIONAL COMMENTS (DISABLED BY DEFAULT)
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  author_id uuid not null references public.users(id) on delete set null,
  content text not null check (char_length(content) between 1 and 500),
  created_at timestamptz not null default now()
);
create index on public.comments (post_id, created_at desc);
