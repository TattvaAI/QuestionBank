-- COPY AND PASTE THIS ENTIRE SQL INTO SUPABASE SQL EDITOR
-- Go to: https://supabase.com/dashboard/project/lnmmgzzeqyqwmkwzpbww/sql/new

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Subjects Table
create table if not exists public.subjects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  code text not null unique,
  branch text not null,
  semester int not null
);

-- 2. Resources Table
create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  type text not null check (type in ('PYQ', 'NOTES')),
  file_url text not null,
  subject_id uuid references public.subjects(id) on delete cascade not null,
  downloads_count int default 0,
  created_at timestamptz default now()
);

-- 3. Uploads Table (Audit Log)
create table if not exists public.uploads (
  id uuid primary key default gen_random_uuid(),
  resource_id uuid references public.resources(id) on delete cascade not null,
  uploader_ip text,
  uploaded_at timestamptz default now()
);

-- Create storage bucket (ignore error if exists)
insert into storage.buckets (id, name, public) values ('vault_files', 'vault_files', true) on conflict do nothing;

-- Enable RLS but allow public access
alter table public.subjects enable row level security;
alter table public.resources enable row level security;
alter table public.uploads enable row level security;

create policy "Public read subjects" on public.subjects for select using (true);
create policy "Public insert subjects" on public.subjects for insert with check (true);
create policy "Public read resources" on public.resources for select using (true);
create policy "Public insert resources" on public.resources for insert with check (true);
create policy "Public read uploads" on public.uploads for select using (true);
create policy "Public insert uploads" on public.uploads for insert with check (true);

-- Seed Subjects
insert into public.subjects (name, code, branch, semester) values
  ('Digital Logic', 'CS301', 'Computer Science', 3),
  ('Data Structures', 'CS302', 'Computer Science', 3),
  ('Discrete Math', 'CS303', 'Computer Science', 3),
  ('Object Oriented Prog', 'CS304', 'Computer Science', 3),
  ('Operating Systems', 'CS401', 'Computer Science', 4),
  ('Algorithms', 'CS402', 'Computer Science', 4),
  ('Computer Arch', 'CS403', 'Computer Science', 4),
  ('Databases', 'CS501', 'Computer Science', 5),
  ('Computer Networks', 'CS502', 'Computer Science', 5),
  ('Machine Learning', 'CS601', 'Computer Science', 6),
  ('Artificial Intelligence', 'CS602', 'Computer Science', 6),
  ('Compiler Design', 'CS603', 'Computer Science', 6),
  ('Software Engineering', 'CS604', 'Computer Science', 6),
  ('Web Development', 'CS701', 'Computer Science', 7),
  ('Cloud Computing', 'CS702', 'Computer Science', 7),
  ('Cyber Security', 'CS703', 'Computer Science', 7),
  ('Big Data Analytics', 'CS704', 'Computer Science', 7),
  ('Deep Learning', 'CS801', 'Computer Science', 8),
  ('Blockchain Technology', 'CS802', 'Computer Science', 8),
  ('Analog Circuits', 'EC301', 'Electronics', 3),
  ('Signals & Systems', 'EC302', 'Electronics', 3),
  ('Network Theory', 'EC303', 'Electronics', 3),
  ('Microprocessors', 'EC401', 'Electronics', 4),
  ('Communication Sys', 'EC402', 'Electronics', 4),
  ('Control Systems', 'EC403', 'Electronics', 4),
  ('Digital Signal Processing', 'EC501', 'Electronics', 5),
  ('VLSI Design', 'EC502', 'Electronics', 5),
  ('Embedded Systems', 'EC601', 'Electronics', 6),
  ('Antenna & Wave Propagation', 'EC602', 'Electronics', 6),
  ('Wireless Communication', 'EC701', 'Electronics', 7),
  ('IoT Systems', 'EC702', 'Electronics', 7),
  ('Thermodynamics', 'ME301', 'Mechanical', 3),
  ('Fluid Mechanics', 'ME302', 'Mechanical', 3),
  ('Strength of Materials', 'ME303', 'Mechanical', 3),
  ('Heat Transfer', 'ME401', 'Mechanical', 4),
  ('Manufacturing Processes', 'ME402', 'Mechanical', 4),
  ('Theory of Machines', 'ME403', 'Mechanical', 4),
  ('Machine Design', 'ME501', 'Mechanical', 5),
  ('CAD/CAM', 'ME502', 'Mechanical', 5),
  ('Automobile Engineering', 'ME601', 'Mechanical', 6),
  ('Robotics', 'ME602', 'Mechanical', 6),
  ('Solid Mechanics', 'CE301', 'Civil', 3),
  ('Surveying', 'CE302', 'Civil', 3),
  ('Building Materials', 'CE303', 'Civil', 3),
  ('Structural Analysis', 'CE401', 'Civil', 4),
  ('Geotechnical Engineering', 'CE402', 'Civil', 4),
  ('Hydraulics', 'CE403', 'Civil', 4),
  ('Transportation Engineering', 'CE501', 'Civil', 5),
  ('Environmental Engineering', 'CE502', 'Civil', 5),
  ('Concrete Technology', 'CE601', 'Civil', 6),
  ('Construction Management', 'CE602', 'Civil', 6),
  ('Circuit Theory', 'EE301', 'Electrical', 3),
  ('Electrical Machines', 'EE302', 'Electrical', 3),
  ('Electromagnetic Theory', 'EE303', 'Electrical', 3),
  ('Power Systems', 'EE401', 'Electrical', 4),
  ('Power Electronics', 'EE402', 'Electrical', 4),
  ('Electrical Measurements', 'EE403', 'Electrical', 4),
  ('High Voltage Engineering', 'EE501', 'Electrical', 5),
  ('Switchgear & Protection', 'EE502', 'Electrical', 5),
  ('Engineering Mathematics I', 'MA101', 'Mathematics', 1),
  ('Engineering Mathematics II', 'MA102', 'Mathematics', 2),
  ('Probability & Statistics', 'MA201', 'Mathematics', 2),
  ('Numerical Methods', 'MA301', 'Mathematics', 3),
  ('Linear Algebra', 'MA302', 'Mathematics', 3),
  ('Engineering Physics', 'PH101', 'Physics', 1),
  ('Applied Physics', 'PH102', 'Physics', 2),
  ('Engineering Chemistry', 'CH101', 'Chemistry', 1),
  ('Environmental Science', 'CH102', 'Chemistry', 2)
on conflict (code) do nothing;

-- Storage Policies
create policy "Public Access" 
on storage.objects for select 
using ( bucket_id = 'vault_files' );

create policy "Public Upload" 
on storage.objects for insert 
with check ( bucket_id = 'vault_files' );
