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
  console.error('Missing Supabase credentials')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, serviceKey, {
  db: { schema: 'public' },
  auth: { persistSession: false }
})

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

async function setup() {
  console.log('🚀 Setting up database via REST API...\n')

  // First check if tables exist
  const { data: testData, error: testError } = await supabase
    .from('subjects')
    .select('id')
    .limit(1)

  if (testError && testError.code === 'PGRST205') {
    console.log('❌ Database tables do not exist yet.')
    console.log('\nThe tables need to be created first. Since the SQL Editor is stuck,')
    console.log('please provide your database password and I will set it up.\n')
    console.log('Go to: Supabase Dashboard > Project Settings > Database')
    console.log('Look for "Database password" or "Connection string"\n')
    return
  }

  // Tables exist, seed data
  console.log('✅ Tables exist, seeding subjects...\n')

  const { data, error } = await supabase
    .from('subjects')
    .upsert(subjects, { onConflict: 'code', ignoreDuplicates: true })
    .select()

  if (error) {
    console.error('Error seeding:', error)
    return
  }

  const { count } = await supabase
    .from('subjects')
    .select('*', { count: 'exact', head: true })

  console.log(`✅ ${count} subjects in database`)
  console.log('\n🎉 Setup complete! Refresh your upload page.')
}

setup()
