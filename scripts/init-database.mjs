import postgres from 'postgres'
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

// Connection string format: postgres://user:password@host:port/database
// For Supabase: postgres://postgres.[ref]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres
const DATABASE_URL = process.env.DATABASE_URL

if (!DATABASE_URL) {
  console.log(`
❌ DATABASE_URL not found in .env.local

To get your database connection string:
1. Go to Supabase Dashboard > Project Settings > Database
2. Copy the "Connection string" (URI format)
3. Add it to .env.local as:
   DATABASE_URL=postgres://postgres.[your-project-ref]:[your-db-password]@aws-0-[region].pooler.supabase.com:6543/postgres

Note: Replace [your-db-password] with your actual database password.
If you forgot it, you can reset it in Database Settings.
`)
  process.exit(1)
}

const sql = postgres(DATABASE_URL)

async function setup() {
  console.log('🚀 Setting up database tables...\n')

  try {
    // Enable UUID extension
    await sql`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`
    console.log('✅ UUID extension enabled')

    // Create subjects table
    await sql`
      CREATE TABLE IF NOT EXISTS public.subjects (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        name text NOT NULL,
        code text NOT NULL UNIQUE,
        branch text NOT NULL,
        semester int NOT NULL
      )
    `
    console.log('✅ Subjects table created')

    // Create resources table
    await sql`
      CREATE TABLE IF NOT EXISTS public.resources (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        title text NOT NULL,
        type text NOT NULL CHECK (type IN ('PYQ', 'NOTES')),
        file_url text NOT NULL,
        subject_id uuid REFERENCES public.subjects(id) ON DELETE CASCADE NOT NULL,
        downloads_count int DEFAULT 0,
        created_at timestamptz DEFAULT now()
      )
    `
    console.log('✅ Resources table created')

    // Create uploads table
    await sql`
      CREATE TABLE IF NOT EXISTS public.uploads (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        resource_id uuid REFERENCES public.resources(id) ON DELETE CASCADE NOT NULL,
        uploader_ip text,
        uploaded_at timestamptz DEFAULT now()
      )
    `
    console.log('✅ Uploads table created')

    // Enable RLS
    await sql`ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY`
    await sql`ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY`
    await sql`ALTER TABLE public.uploads ENABLE ROW LEVEL SECURITY`
    console.log('✅ RLS enabled')

    // Create policies (drop first if exist)
    const policies = [
      { table: 'subjects', name: 'Public read subjects', op: 'SELECT', using: 'true' },
      { table: 'subjects', name: 'Public insert subjects', op: 'INSERT', check: 'true' },
      { table: 'resources', name: 'Public read resources', op: 'SELECT', using: 'true' },
      { table: 'resources', name: 'Public insert resources', op: 'INSERT', check: 'true' },
      { table: 'resources', name: 'Public update resources', op: 'UPDATE', using: 'true' },
      { table: 'uploads', name: 'Public read uploads', op: 'SELECT', using: 'true' },
      { table: 'uploads', name: 'Public insert uploads', op: 'INSERT', check: 'true' },
    ]

    for (const p of policies) {
      try {
        await sql.unsafe(`DROP POLICY IF EXISTS "${p.name}" ON public.${p.table}`)
        if (p.op === 'SELECT' || p.op === 'UPDATE') {
          await sql.unsafe(`CREATE POLICY "${p.name}" ON public.${p.table} FOR ${p.op} USING (${p.using})`)
        } else {
          await sql.unsafe(`CREATE POLICY "${p.name}" ON public.${p.table} FOR ${p.op} WITH CHECK (${p.check})`)
        }
      } catch (e) {
        // Policy might already exist, ignore
      }
    }
    console.log('✅ RLS policies created')

    // Seed subjects
    console.log('\n📚 Seeding subjects...')
    
    const subjects = [
      { name: 'Digital Logic', code: 'CS301', branch: 'Computer Science', semester: 3 },
      { name: 'Data Structures', code: 'CS302', branch: 'Computer Science', semester: 3 },
      { name: 'Discrete Math', code: 'CS303', branch: 'Computer Science', semester: 3 },
      { name: 'Object Oriented Prog', code: 'CS304', branch: 'Computer Science', semester: 3 },
      { name: 'Operating Systems', code: 'CS401', branch: 'Computer Science', semester: 4 },
      { name: 'Algorithms', code: 'CS402', branch: 'Computer Science', semester: 4 },
      { name: 'Computer Arch', code: 'CS403', branch: 'Computer Science', semester: 4 },
      { name: 'Databases', code: 'CS501', branch: 'Computer Science', semester: 5 },
      { name: 'Computer Networks', code: 'CS502', branch: 'Computer Science', semester: 5 },
      { name: 'Machine Learning', code: 'CS601', branch: 'Computer Science', semester: 6 },
      { name: 'Artificial Intelligence', code: 'CS602', branch: 'Computer Science', semester: 6 },
      { name: 'Compiler Design', code: 'CS603', branch: 'Computer Science', semester: 6 },
      { name: 'Software Engineering', code: 'CS604', branch: 'Computer Science', semester: 6 },
      { name: 'Web Development', code: 'CS701', branch: 'Computer Science', semester: 7 },
      { name: 'Cloud Computing', code: 'CS702', branch: 'Computer Science', semester: 7 },
      { name: 'Cyber Security', code: 'CS703', branch: 'Computer Science', semester: 7 },
      { name: 'Big Data Analytics', code: 'CS704', branch: 'Computer Science', semester: 7 },
      { name: 'Deep Learning', code: 'CS801', branch: 'Computer Science', semester: 8 },
      { name: 'Blockchain Technology', code: 'CS802', branch: 'Computer Science', semester: 8 },
      { name: 'Analog Circuits', code: 'EC301', branch: 'Electronics', semester: 3 },
      { name: 'Signals & Systems', code: 'EC302', branch: 'Electronics', semester: 3 },
      { name: 'Network Theory', code: 'EC303', branch: 'Electronics', semester: 3 },
      { name: 'Microprocessors', code: 'EC401', branch: 'Electronics', semester: 4 },
      { name: 'Communication Sys', code: 'EC402', branch: 'Electronics', semester: 4 },
      { name: 'Control Systems', code: 'EC403', branch: 'Electronics', semester: 4 },
      { name: 'Digital Signal Processing', code: 'EC501', branch: 'Electronics', semester: 5 },
      { name: 'VLSI Design', code: 'EC502', branch: 'Electronics', semester: 5 },
      { name: 'Embedded Systems', code: 'EC601', branch: 'Electronics', semester: 6 },
      { name: 'Antenna & Wave Propagation', code: 'EC602', branch: 'Electronics', semester: 6 },
      { name: 'Wireless Communication', code: 'EC701', branch: 'Electronics', semester: 7 },
      { name: 'IoT Systems', code: 'EC702', branch: 'Electronics', semester: 7 },
      { name: 'Thermodynamics', code: 'ME301', branch: 'Mechanical', semester: 3 },
      { name: 'Fluid Mechanics', code: 'ME302', branch: 'Mechanical', semester: 3 },
      { name: 'Strength of Materials', code: 'ME303', branch: 'Mechanical', semester: 3 },
      { name: 'Heat Transfer', code: 'ME401', branch: 'Mechanical', semester: 4 },
      { name: 'Manufacturing Processes', code: 'ME402', branch: 'Mechanical', semester: 4 },
      { name: 'Theory of Machines', code: 'ME403', branch: 'Mechanical', semester: 4 },
      { name: 'Machine Design', code: 'ME501', branch: 'Mechanical', semester: 5 },
      { name: 'CAD/CAM', code: 'ME502', branch: 'Mechanical', semester: 5 },
      { name: 'Automobile Engineering', code: 'ME601', branch: 'Mechanical', semester: 6 },
      { name: 'Robotics', code: 'ME602', branch: 'Mechanical', semester: 6 },
      { name: 'Solid Mechanics', code: 'CE301', branch: 'Civil', semester: 3 },
      { name: 'Surveying', code: 'CE302', branch: 'Civil', semester: 3 },
      { name: 'Building Materials', code: 'CE303', branch: 'Civil', semester: 3 },
      { name: 'Structural Analysis', code: 'CE401', branch: 'Civil', semester: 4 },
      { name: 'Geotechnical Engineering', code: 'CE402', branch: 'Civil', semester: 4 },
      { name: 'Hydraulics', code: 'CE403', branch: 'Civil', semester: 4 },
      { name: 'Transportation Engineering', code: 'CE501', branch: 'Civil', semester: 5 },
      { name: 'Environmental Engineering', code: 'CE502', branch: 'Civil', semester: 5 },
      { name: 'Concrete Technology', code: 'CE601', branch: 'Civil', semester: 6 },
      { name: 'Construction Management', code: 'CE602', branch: 'Civil', semester: 6 },
      { name: 'Circuit Theory', code: 'EE301', branch: 'Electrical', semester: 3 },
      { name: 'Electrical Machines', code: 'EE302', branch: 'Electrical', semester: 3 },
      { name: 'Electromagnetic Theory', code: 'EE303', branch: 'Electrical', semester: 3 },
      { name: 'Power Systems', code: 'EE401', branch: 'Electrical', semester: 4 },
      { name: 'Power Electronics', code: 'EE402', branch: 'Electrical', semester: 4 },
      { name: 'Electrical Measurements', code: 'EE403', branch: 'Electrical', semester: 4 },
      { name: 'High Voltage Engineering', code: 'EE501', branch: 'Electrical', semester: 5 },
      { name: 'Switchgear & Protection', code: 'EE502', branch: 'Electrical', semester: 5 },
      { name: 'Engineering Mathematics I', code: 'MA101', branch: 'Mathematics', semester: 1 },
      { name: 'Engineering Mathematics II', code: 'MA102', branch: 'Mathematics', semester: 2 },
      { name: 'Probability & Statistics', code: 'MA201', branch: 'Mathematics', semester: 2 },
      { name: 'Numerical Methods', code: 'MA301', branch: 'Mathematics', semester: 3 },
      { name: 'Linear Algebra', code: 'MA302', branch: 'Mathematics', semester: 3 },
      { name: 'Engineering Physics', code: 'PH101', branch: 'Physics', semester: 1 },
      { name: 'Applied Physics', code: 'PH102', branch: 'Physics', semester: 2 },
      { name: 'Engineering Chemistry', code: 'CH101', branch: 'Chemistry', semester: 1 },
      { name: 'Environmental Science', code: 'CH102', branch: 'Chemistry', semester: 2 },
    ]

    for (const subject of subjects) {
      try {
        await sql`
          INSERT INTO public.subjects (name, code, branch, semester)
          VALUES (${subject.name}, ${subject.code}, ${subject.branch}, ${subject.semester})
          ON CONFLICT (code) DO NOTHING
        `
      } catch (e) {
        // Ignore duplicates
      }
    }
    
    const count = await sql`SELECT COUNT(*) FROM public.subjects`
    console.log(`✅ ${count[0].count} subjects in database`)

    console.log('\n🎉 Database setup complete!')
    
  } catch (error) {
    console.error('❌ Error:', error.message)
  } finally {
    await sql.end()
  }
}

setup()
