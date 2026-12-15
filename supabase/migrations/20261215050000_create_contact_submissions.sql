create table public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null
    check (char_length(btrim(full_name)) between 2 and 120),
  email text not null
    check (
      char_length(btrim(email)) between 3 and 254
      and email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    ),
  phone text
    check (
      phone is null
      or char_length(btrim(phone)) between 8 and 32
    ),
  service_interest text not null
    check (
      service_interest in (
        'social_media_strategy',
        'instagram_content',
        'youtube_content',
        'linkedin_content',
        'multichannel',
        'other'
      )
    ),
  project_details text not null
    check (char_length(btrim(project_details)) between 10 and 4000)
);

alter table public.contact_submissions enable row level security;

grant usage on schema public to anon, authenticated;
revoke all on table public.contact_submissions from anon, authenticated;
grant insert on table public.contact_submissions to anon, authenticated;

create policy "Public can submit contact requests"
  on public.contact_submissions
  for insert
  to anon, authenticated
  with check (true);

comment on table public.contact_submissions is
  'Contact form submissions. Public clients may insert only; reading requires a trusted admin role.';
