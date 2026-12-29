create table if not exists media (
  id uuid primary key default gen_random_uuid(),
  filename text not null,
  mime text not null,
  bytes bytea not null,
  width int not null,
  height int not null,
  alt jsonb not null default '{}',
  credit text not null default '',
  licence text not null default '',
  source_url text not null default '',
  placeholder boolean not null default false,
  created_at timestamptz not null default now()
);

-- Every editable piece of content is one entry. Its fields live in data: {"en":{},"hi":{},"kn":{},"shared":{}}
create table if not exists entries (
  id uuid primary key default gen_random_uuid(),
  type text not null,
  slug text not null,
  position int not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published')),
  image_id uuid references media(id) on delete set null,
  data jsonb not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (type, slug)
);
create index if not exists entries_type_idx on entries (type, status, position);

create table if not exists settings (
  key text primary key,
  value text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  name text not null,
  role text not null default 'editor' check (role in ('admin', 'editor')),
  password_hash text not null,
  created_at timestamptz not null default now()
);

create table if not exists sessions (
  token_hash text primary key,
  user_id uuid not null references users(id) on delete cascade,
  expires_at timestamptz not null
);

create sequence if not exists enquiry_ref start 1001;
create table if not exists enquiries (
  id uuid primary key default gen_random_uuid(),
  ref text not null unique default 'RB-' || nextval('enquiry_ref'),
  form text not null,
  name text not null,
  phone text not null,
  email text not null default '',
  data jsonb not null default '{}',
  locale text not null default 'en',
  consent_at timestamptz not null default now(),
  status text not null default 'new' check (status in ('new', 'in_progress', 'closed', 'spam')),
  notes text not null default '',
  notify_status text not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists enquiries_list_idx on enquiries (created_at desc);

create table if not exists rate_events (
  bucket text not null,
  at timestamptz not null default now()
);
create index if not exists rate_events_idx on rate_events (bucket, at);

create table if not exists audit_log (
  id bigserial primary key,
  user_email text not null,
  action text not null,
  detail text not null default '',
  at timestamptz not null default now()
);
