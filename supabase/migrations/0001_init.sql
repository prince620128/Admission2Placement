-- Admission2Placement: first database setup.
-- Run once in Supabase > SQL Editor.

create type application_status as enum
  ('received', 'counselling', 'documents', 'submitted', 'confirmed', 'on_hold', 'closed');

create table staff (
  user_id uuid primary key references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 2 and 80),
  created_at timestamptz not null default now()
);

create table applications (
  id uuid primary key default gen_random_uuid(),
  number text not null unique,
  status application_status not null default 'received',
  program text not null check (program in (
    'class-10', 'class-12', 'btech', 'mtech', 'bba', 'mba',
    'medical-ug', 'medical-pg', 'ug-degrees', 'pg-degrees')),
  starting_point text not null check (starting_point in (
    '10-not', '10-pass', '12-not', '12-pass', 'diploma', 'graduate')),
  full_name text not null check (char_length(full_name) between 2 and 80),
  dob date not null,
  phone text not null check (phone ~ '^[6-9][0-9]{9}$'),
  email text check (char_length(email) <= 120),
  state text not null check (char_length(state) between 2 and 60),
  city text not null check (char_length(city) between 2 and 60),
  message text check (char_length(message) <= 600),
  guardian_name text check (char_length(guardian_name) <= 80),
  guardian_phone text check (guardian_phone ~ '^[6-9][0-9]{9}$'),
  contact_mode text not null check (contact_mode in ('call', 'whatsapp', 'email')),
  contact_time text not null check (contact_time in ('morning', 'afternoon', 'evening')),
  consent_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);
create index applications_phone_idx on applications (phone, created_at desc);
create index applications_status_idx on applications (status, created_at desc);

create table application_events (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references applications (id) on delete cascade,
  status application_status not null,
  public_note text check (char_length(public_note) <= 500),
  private_note text check (char_length(private_note) <= 1000),
  created_by uuid default auth.uid() references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);
create index application_events_app_idx on application_events (application_id, created_at desc);

create table callbacks (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 80),
  phone text not null check (phone ~ '^[6-9][0-9]{9}$'),
  question text check (char_length(question) <= 400),
  contact_mode text not null check (contact_mode in ('call', 'whatsapp')),
  contact_time text not null check (contact_time in ('morning', 'afternoon', 'evening')),
  done boolean not null default false,
  created_at timestamptz not null default now()
);
create index callbacks_phone_idx on callbacks (phone, created_at desc);

create table success_stories (
  id uuid primary key default gen_random_uuid(),
  student_name text not null check (char_length(student_name) between 2 and 80),
  from_point text not null check (char_length(from_point) between 2 and 80),
  outcome text not null check (char_length(outcome) between 2 and 140),
  year int not null check (year between 2015 and 2100),
  quote text check (char_length(quote) <= 400),
  consent_ref text not null check (char_length(consent_ref) between 3 and 200),
  published boolean not null default false,
  created_at timestamptz not null default now()
);

-- Who is staff -------------------------------------------------------------

create function is_staff() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.staff where user_id = auth.uid()) $$;

-- A new event moves the application to that status.
create function apply_event() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  update public.applications set status = new.status where id = new.application_id;
  return new;
end $$;

create trigger application_events_apply
  after insert on application_events
  for each row execute function apply_event();

-- Row-level security: the public can read and write nothing directly. --------

alter table staff enable row level security;
alter table applications enable row level security;
alter table application_events enable row level security;
alter table callbacks enable row level security;
alter table success_stories enable row level security;

revoke all on staff, applications, application_events, callbacks, success_stories from anon, authenticated;
grant select on staff, applications, application_events, callbacks, success_stories to authenticated;
grant insert on application_events, success_stories to authenticated;
grant update (done) on callbacks to authenticated;
grant update (published) on success_stories to authenticated;

create policy "staff see their own row" on staff for select to authenticated
  using (user_id = (select auth.uid()));
create policy "staff read applications" on applications for select to authenticated
  using ((select is_staff()));
create policy "staff read events" on application_events for select to authenticated
  using ((select is_staff()));
create policy "staff add events" on application_events for insert to authenticated
  with check ((select is_staff()) and created_by = (select auth.uid()));
create policy "staff read callbacks" on callbacks for select to authenticated
  using ((select is_staff()));
create policy "staff update callbacks" on callbacks for update to authenticated
  using ((select is_staff())) with check ((select is_staff()));
create policy "staff read stories" on success_stories for select to authenticated
  using ((select is_staff()));
create policy "staff add stories" on success_stories for insert to authenticated
  with check ((select is_staff()));
create policy "staff update stories" on success_stories for update to authenticated
  using ((select is_staff())) with check ((select is_staff()));

-- What the public website may do ---------------------------------------------

create function submit_application(p jsonb) returns text
language plpgsql security definer set search_path = ''
as $$
declare
  v_number text;
  v_id uuid;
  v_dob date := (p ->> 'dob')::date;
  v_phone text := p ->> 'phone';
begin
  -- Two requests with the same phone wait for each other, so the limit holds.
  perform pg_advisory_xact_lock(hashtext('application:' || coalesce(v_phone, '')));
  if (select count(*) from public.applications
      where phone = v_phone and created_at > now() - interval '1 day') >= 3 then
    raise exception 'too_many_requests';
  end if;

  if v_dob > current_date - interval '12 years' then
    raise exception 'invalid_dob';
  end if;
  if v_dob > ((now() at time zone 'Asia/Kolkata')::date - interval '18 years')
     and (coalesce(char_length(p ->> 'guardian_name'), 0) < 2 or p ->> 'guardian_phone' is null) then
    raise exception 'guardian_required';
  end if;

  loop
    v_number := 'A2P-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));
    exit when not exists (select 1 from public.applications where number = v_number);
  end loop;

  insert into public.applications (
    number, program, starting_point, full_name, dob, phone, email, state, city, message,
    guardian_name, guardian_phone, contact_mode, contact_time)
  values (
    v_number, p ->> 'program', p ->> 'starting_point', p ->> 'full_name', v_dob, v_phone,
    p ->> 'email', p ->> 'state', p ->> 'city', p ->> 'message',
    p ->> 'guardian_name', p ->> 'guardian_phone', p ->> 'contact_mode', p ->> 'contact_time')
  returning id into v_id;

  insert into public.application_events (application_id, status, created_by) values (v_id, 'received', null);
  return v_number;
end $$;

-- Needs both the number and the mobile. Returns no personal details.
create function track_application(p_number text, p_phone text) returns jsonb
language sql stable security definer set search_path = ''
as $$
  select jsonb_build_object(
    'number', a.number,
    'program', a.program,
    'status', a.status,
    'createdAt', a.created_at,
    'events', (
      select coalesce(jsonb_agg(jsonb_build_object(
        'status', e.status, 'note', e.public_note, 'createdAt', e.created_at)
        order by e.created_at desc), '[]'::jsonb)
      from public.application_events e where e.application_id = a.id))
  from public.applications a
  where a.number = p_number and a.phone = p_phone
$$;

create function request_callback(p jsonb) returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v_phone text := p ->> 'phone';
begin
  perform pg_advisory_xact_lock(hashtext('callback:' || coalesce(v_phone, '')));
  if (select count(*) from public.callbacks
      where phone = v_phone and created_at > now() - interval '1 day') >= 3 then
    raise exception 'too_many_requests';
  end if;
  insert into public.callbacks (full_name, phone, question, contact_mode, contact_time)
  values (p ->> 'full_name', v_phone, p ->> 'question', p ->> 'contact_mode', p ->> 'contact_time');
end $$;

-- Leaves out the consent reference.
create function published_stories()
returns table (id uuid, student_name text, from_point text, outcome text, year int, quote text)
language sql stable security definer set search_path = ''
as $$
  select id, student_name, from_point, outcome, year, quote
  from public.success_stories where published order by year desc, created_at desc limit 60
$$;

revoke all on function submit_application(jsonb), track_application(text, text),
  request_callback(jsonb), published_stories(), is_staff(), apply_event() from public, anon, authenticated;
grant execute on function submit_application(jsonb), track_application(text, text),
  request_callback(jsonb), published_stories() to anon, authenticated;
grant execute on function is_staff() to authenticated;
