-- Tangle RLS policies (spec §9.2) — exact policies

-- USERS
alter table public.users enable row level security;
create policy "users self read" on public.users for select using ( id = auth.uid() );
create policy "users self insert" on public.users for insert with check ( id = auth.uid() );
create policy "users self update" on public.users for update using ( id = auth.uid() );

-- GROUPS
alter table public.groups enable row level security;
create policy "group readable to members" on public.groups for select using (
  exists (select 1 from public.members m where m.group_id = id and m.user_id = auth.uid())
);
create policy "group insert by any auth" on public.groups for insert with check ( creator_id = auth.uid() );
create policy "group update by admins" on public.groups for update using (
  exists (
    select 1 from public.members m where m.group_id = id and m.user_id = auth.uid() and m.role = 'admin'
  )
);

-- MEMBERS
alter table public.members enable row level security;
create policy "member select self groups" on public.members for select using (
  user_id = auth.uid() or exists (
    select 1 from public.members m where m.group_id = members.group_id and m.user_id = auth.uid()
  )
);
create policy "member insert by admins" on public.members for insert with check (
  exists (
    select 1 from public.members m where m.group_id = members.group_id and m.user_id = auth.uid() and m.role = 'admin'
  )
);
create policy "member delete by admins" on public.members for delete using (
  exists (
    select 1 from public.members m where m.group_id = members.group_id and m.user_id = auth.uid() and m.role = 'admin'
  )
);

-- POSTS
alter table public.posts enable row level security;
create policy "post readable to members" on public.posts for select using (
  exists (select 1 from public.members m where m.group_id = posts.group_id and m.user_id = auth.uid())
);
create policy "post insert by members" on public.posts for insert with check (
  exists (select 1 from public.members m where m.group_id = posts.group_id and m.user_id = auth.uid())
);
create policy "post update by author or admin" on public.posts for update using (
  author_id = auth.uid() or exists (
    select 1 from public.members m where m.group_id = posts.group_id and m.user_id = auth.uid() and m.role = 'admin'
  )
);

-- EVENTS
alter table public.events enable row level security;
create policy "event readable to members" on public.events for select using (
  exists (select 1 from public.members m where m.group_id = events.group_id and m.user_id = auth.uid())
);
create policy "event insert by members" on public.events for insert with check (
  exists (select 1 from public.members m where m.group_id = events.group_id and m.user_id = auth.uid())
);
