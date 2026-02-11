import { createClient } from '@supabase/supabase-js'
import fs from 'fs'
import path from 'path'

// Load env vars from .env.local
try {
  const envPath = path.resolve(process.cwd(), '.env.local')
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8')
    envContent.split('\n').forEach(line => {
      if (!line || line.startsWith('#')) return
      const parts = line.split('=')
      if (parts.length >= 2) {
        const key = parts[0].trim()
        const value = parts.slice(1).join('=').trim()
        process.env[key] = value
      }
    })
  }
} catch (e) {
  console.error('Error loading .env.local:', e)
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !serviceKey) {
  console.error('Missing Supabase credentials in .env.local')
  process.exit(1)
}

// SQL to create tables
const createTablesSQL = `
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

-- Enable RLS but allow public access
alter table public.subjects enable row level security;
alter table public.resources enable row level security;
alter table public.uploads enable row level security;

-- Drop existing policies if they exist (ignore errors)
drop policy if exists "Public read subjects" on public.subjects;
drop policy if exists "Public insert subjects" on public.subjects;
drop policy if exists "Public read resources" on public.resources;
drop policy if exists "Public insert resources" on public.resources;
drop policy if exists "Public update resources" on public.resources;
drop policy if exists "Public read uploads" on public.uploads;
drop policy if exists "Public insert uploads" on public.uploads;

-- Create policies
create policy "Public read subjects" on public.subjects for select using (true);
create policy "Public insert subjects" on public.subjects for insert with check (true);
create policy "Public read resources" on public.resources for select using (true);
create policy "Public insert resources" on public.resources for insert with check (true);
create policy "Public update resources" on public.resources for update using (true);
create policy "Public read uploads" on public.uploads for select using (true);
create policy "Public insert uploads" on public.uploads for insert with check (true);
`

async function setupDatabase() {
  console.log('Setting up database tables...')
  
  // Use fetch to call the Supabase SQL endpoint directly
  const response = await fetch(`${supabaseUrl}/rest/v1/rpc/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'apikey': serviceKey,
      'Authorization': `Bearer ${serviceKey}`,
    },
    body: JSON.stringify({})
  })

  // Since we can't run raw SQL via REST API without pg_graphql or a custom function,
  // let's try using the Management API instead
  console.log('Note: Tables need to be created via Supabase Dashboard SQL Editor.')
  console.log('Since SQL Editor is stuck, trying alternative approach...')
  
  // Alternative: Use supabase-js to check if tables exist and provide guidance
  const supabase = createClient(supabaseUrl, serviceKey)
  
  // Test if subjects table exists
  const { data, error } = await supabase.from('subjects').select('id').limit(1)
  
  if (error && error.code === 'PGRST205') {
    console.log('\n❌ Database tables do not exist.')
    console.log('\nThe SQL Editor is stuck, so here are alternative options:\n')
    console.log('Option 1: Try the Supabase CLI')
    console.log('  1. Install: npm install -g supabase')
    console.log('  2. Login: supabase login')
    console.log('  3. Link: supabase link --project-ref lnmmgzzeqyqwmkwzpbww')
    console.log('  4. Run: supabase db push\n')
    console.log('Option 2: Use psql directly')
    console.log('  Get connection string from Supabase Dashboard > Settings > Database')
    console.log('  Then run: psql "your-connection-string" -f supabase/setup-all.sql\n')
    console.log('Option 3: Try SQL Editor later when it loads')
    console.log('  Copy contents of supabase/setup-all.sql and paste in SQL Editor\n')
    
    // Let's try the Supabase Management API
    console.log('Attempting to use Supabase Management API...')
  } else if (data) {
    console.log('✅ Tables already exist!')
  }
}

setupDatabase()
