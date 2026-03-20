-- ArchVision AI core data model (Supabase/Postgres)
create table if not exists companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_url text,
  accent_color text default '#5FA8FF',
  created_at timestamptz default now()
);

create table if not exists profiles (
  id uuid primary key,
  company_id uuid references companies(id),
  full_name text not null,
  role text check (role in ('Owner','Admin','Architect','Designer','Viewer')),
  created_at timestamptz default now()
);

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references companies(id),
  name text not null,
  client_name text,
  category text,
  status text,
  location text,
  total_area numeric,
  created_at timestamptz default now()
);

create table if not exists project_uploads (id uuid primary key default gen_random_uuid(), project_id uuid references projects(id), file_type text, file_url text, metadata jsonb default '{}');
create table if not exists project_rooms (id uuid primary key default gen_random_uuid(), project_id uuid references projects(id), room_type text);
create table if not exists style_presets (id uuid primary key default gen_random_uuid(), name text, description text, attributes jsonb);
create table if not exists custom_styles (id uuid primary key default gen_random_uuid(), project_id uuid references projects(id), name text, config jsonb);
create table if not exists ai_generations (id uuid primary key default gen_random_uuid(), project_id uuid references projects(id), prompt text, settings jsonb, created_at timestamptz default now());
create table if not exists generation_versions (id uuid primary key default gen_random_uuid(), generation_id uuid references ai_generations(id), version_number int, image_url text, metadata jsonb);
create table if not exists concept_notes (id uuid primary key default gen_random_uuid(), generation_version_id uuid references generation_versions(id), visibility text, body text);
create table if not exists revisions (id uuid primary key default gen_random_uuid(), project_id uuid references projects(id), requested_by uuid references profiles(id), status text, priority text, comment text);
create table if not exists revision_comments (id uuid primary key default gen_random_uuid(), revision_id uuid references revisions(id), author_id uuid references profiles(id), body text, internal boolean default false);
create table if not exists client_presentations (id uuid primary key default gen_random_uuid(), project_id uuid references projects(id), token text unique, settings jsonb, published_at timestamptz);
create table if not exists presentation_feedback (id uuid primary key default gen_random_uuid(), presentation_id uuid references client_presentations(id), concept_id uuid, feedback text, action text);
create table if not exists team_members (id uuid primary key default gen_random_uuid(), company_id uuid references companies(id), profile_id uuid references profiles(id), permission_scope jsonb);
create table if not exists subscriptions (id uuid primary key default gen_random_uuid(), company_id uuid references companies(id), plan text, status text, renewal_at timestamptz);
create table if not exists activity_logs (id uuid primary key default gen_random_uuid(), company_id uuid references companies(id), actor_id uuid references profiles(id), action text, entity_type text, entity_id uuid, created_at timestamptz default now());
