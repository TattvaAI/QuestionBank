-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Subjects Table
create table public.subjects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  code text not null unique,
  branch text not null,
  semester int not null
);

-- 2. Resources Table
create table public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  type text not null check (type in ('PYQ', 'NOTES')),
  file_url text not null,
  subject_id uuid references public.subjects(id) on delete cascade not null,
  downloads_count int default 0,
  created_at timestamptz default now()
);

-- 3. Uploads Table (Audit Log)
create table public.uploads (
  id uuid primary key default gen_random_uuid(),
  resource_id uuid references public.resources(id) on delete cascade not null,
  uploader_ip text,
  uploaded_at timestamptz default now()
);

-- Note: Run this in Supabase SQL Editor to enable storage
-- insert into storage.buckets (id, name, public) values ('vault_files', 'vault_files', true);

-- Policies for Storage (Assuming 'vault_files' bucket exists)
-- create policy "Public Access" on storage.objects for select using ( bucket_id = 'vault_files' );
-- create policy "Public Upload" on storage.objects for insert with check ( bucket_id = 'vault_files' );
