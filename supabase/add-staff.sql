-- Run after creating the person in Supabase > Authentication > Users.
-- Change the email and the name first.
insert into staff (user_id, name)
select id, 'Your name' from auth.users where email = 'you@example.com';
