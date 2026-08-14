-- Tangle dev seed data (spec §20)

insert into public.users (id, username, full_name, avatar_url)
values
('00000000-0000-0000-0000-000000000001','lolo','Lolito','/avatars/lolo.png');

insert into public.groups (id, name, description, creator_id)
values
('10000000-0000-0000-0000-000000000001','La Banda','El grupito de siempre', '00000000-0000-0000-0000-000000000001');

insert into public.members (user_id, group_id, role)
values
('00000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001','admin');

insert into public.posts (group_id, author_id, content)
values
('10000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000001','Primer post de prueba');
