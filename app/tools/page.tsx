import Link from 'next/link'
import { Image as ImageIcon, Calculator, FileText, ArrowRight, Wrench, GraduationCap, Clock } from 'lucide-react'

export const metadata = {
  title: 'Student Tools | Campus Vault',
  description: 'Free tools to help you with your academic journey - photo resizer, CGPA calculator, and more.',
}

const tools = [
  {
    id: 'photo-resizer',
    name: 'Exam Photo Resizer',
    description: 'Resize your photos to exact dimensions required for exam forms, admit cards, and applications.',
    icon: ImageIcon,
    gradient: 'from-pink-500 to-rose-500',
    features: ['Passport size', 'Custom dimensions', 'Multiple formats', 'Instant download'],
    href: '/tools/photo-resizer',
    badge: 'Popular',
  },
  {
    id: 'cgpa-calculator',
    name: 'CGPA Calculator',
    description: 'Calculate your CGPA or SGPA easily. Supports multiple grading systems and credit-based calculations.',
    icon: Calculator,
    gradient: 'from-blue-500 to-cyan-500',
    features: ['Multiple grading scales', 'Credit-based', 'Semester-wise', 'Export results'],
    href: '/tools/cgpa-calculator',
    badge: 'New',
  },
]

const upcomingTools = [
  { name: 'Percentage Calculator', icon: Calculator },
  { name: 'Study Planner', icon: Clock },
  { name: 'Notes Summarizer', icon: FileText },
]

export default function ToolsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-blue-950/30 dark:via-indigo-950/30 dark:to-purple-950/30">
        <div className="absolute inset-0 grid-pattern opacity-50" />
        <div className="container-wide relative py-16 md:py-24 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 mb-6">
            <Wrench className="w-4 h-4" />
            <span className="text-sm font-medium">Free Tools</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            🛠️ Student Tools
          </h1>
          <p className="text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">
            Free utilities designed to make your academic life easier. No sign-up required.
          </p>
        </div>
      </section>

      <div className="container-wide py-12">
        {/* Main Tools */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {tools.map((tool) => (
            <Link
              key={tool.id}
              href={tool.href}
              className="group relative bg-[var(--background)] rounded-2xl border border-[var(--border)] p-6 hover:shadow-xl hover:border-purple-500/50 transition-all hover:-translate-y-1"
            >
              {tool.badge && (
                <span className={`absolute top-4 right-4 px-2 py-1 rounded-full text-xs font-medium ${
                  tool.badge === 'Popular' 
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-400'
                    : 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-400'
                }`}>
                  {tool.badge}
                </span>
              )}
              
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${tool.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <tool.icon className="w-7 h-7 text-white" />
              </div>
              
              <h3 className="text-xl font-semibold mb-2">{tool.name}</h3>
              <p className="text-[var(--muted-foreground)] text-sm mb-4">{tool.description}</p>
              
              <ul className="space-y-2 mb-6">
                {tool.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-[var(--muted-foreground)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <span className="inline-flex items-center text-sm font-medium text-purple-600 dark:text-purple-400">
                Open Tool <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>

        {/* Coming Soon */}
        <div className="bg-[var(--muted)]/30 rounded-2xl p-8 text-center">
          <GraduationCap className="w-12 h-12 mx-auto text-[var(--muted-foreground)] mb-4" />
          <h2 className="text-2xl font-bold mb-2">More Tools Coming Soon</h2>
          <p className="text-[var(--muted-foreground)] mb-6 max-w-xl mx-auto">
            We're working on more useful tools to help you succeed. Stay tuned!
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {upcomingTools.map((tool) => (
              <div
                key={tool.name}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--background)] border border-[var(--border)] rounded-lg text-sm text-[var(--muted-foreground)]"
              >
                <tool.icon className="w-4 h-4" />
                {tool.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
