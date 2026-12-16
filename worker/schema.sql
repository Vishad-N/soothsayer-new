create table if not exists leads (
  id uuid primary key,
  kind text not null,
  form text not null,
  page text,
  topic text,
  name text not null,
  email text not null,
  company text,
  phone text,
  job_title text,
  payload jsonb not null default '{}'::jsonb,
  case_study_slug text,
  ip_hash text,
  email_hash text,
  referrer text,
  city text,
  region text,
  country text,
  created_at timestamptz not null default now()
);

alter table leads add column if not exists referrer text;

alter table leads add column if not exists city text;

alter table leads add column if not exists region text;

alter table leads add column if not exists country text;

create index if not exists leads_rate_ip on leads (ip_hash, created_at desc);

create index if not exists leads_rate_email on leads (email_hash, created_at desc);

create table if not exists applications (
  id uuid primary key,
  job_title text not null,
  page text,
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text,
  city text,
  state text,
  country text,
  linkedin text,
  recent_job_title text,
  source text,
  resume_link text,
  additional_document_link text,
  ip_hash text,
  email_hash text,
  created_at timestamptz not null default now()
);

alter table applications add column if not exists ip text;

alter table applications add column if not exists ip_city text;

alter table applications add column if not exists ip_region text;

alter table applications add column if not exists ip_country text;

create index if not exists applications_rate_ip on applications (ip_hash, created_at desc);

create index if not exists applications_rate_email on applications (email_hash, created_at desc);

create table if not exists email_sends (
  id uuid primary key,
  lead_id uuid references leads (id) on delete cascade,
  application_id uuid references applications (id) on delete cascade,
  role text not null,
  to_address text not null,
  subject text not null,
  status text not null,
  provider_id text,
  error text,
  created_at timestamptz not null default now()
);
