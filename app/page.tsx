import Link from 'next/link'
import { 
  BookOpen, FileText, Download, Users, ArrowRight, Search, 
  Sparkles, TrendingUp, Clock, Star, ChevronRight, Upload,
  GraduationCap, Calculator, Image as ImageIcon, Zap
} from 'lucide-react'
import { getStats, getRecentResources, getTopContributors } from '@/lib/google-sheets'
import { AnimatedCounter } from '@/components/ui/animated-counter'
import { ResourceCard } from '@/components/resource-card'
import { NoticesSection } from '@/components/notices-section'
import { SearchInput } from '@/components/search-input'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const [stats, recentResources, topContributors] = await Promise.all([
    getStats(),
    getRecentResources(6),
    getTopContributors(5),
  ])

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 grid-pattern opacity-50" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-pink-500/20 to-orange-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        
        <div className="container-wide relative py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--muted)] border border-[var(--border)] mb-8 animate-fade-in">
              <Sparkles className="w-4 h-4 text-yellow-500" />
              <span className="text-sm font-medium">Trusted by 10,000+ students</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 animate-slide-up">
              Your Ultimate
              <span className="block gradient-text">Study Resource Hub</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-[var(--muted-foreground)] max-w-2xl mx-auto mb-10 animate-slide-up stagger-1">
              Access thousands of previous year question papers, notes, and study materials. 
              Crowdsourced by students, for students.
            </p>

            {/* Search Bar - Add this here */}
            <div className="max-w-2xl mx-auto mb-10 animate-slide-up stagger-2">
              <div className="p-2 rounded-2xl bg-white/50 dark:bg-black/50 backdrop-blur-xl border border-white/20 dark:border-white/10 shadow-2xl">
                <SearchInput />
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up stagger-2">
              <Link
                href="/browse"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white rounded-xl text-lg font-semibold hover:shadow-xl hover:shadow-purple-500/25 transition-all hover:-translate-y-1"
              >
                <Search className="w-5 h-5" />
                Browse Resources
              </Link>
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSeA9uGsUaxKsVxhUsA6_sk0DyxIXSd7pLBmaaYxSKmKKXbLvw/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[var(--background)] border-2 border-[var(--border)] rounded-xl text-lg font-semibold hover:border-[var(--foreground)] transition-all hover:-translate-y-1"
              >
                <Upload className="w-5 h-5" />
                Contribute
              </a>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 animate-slide-up stagger-3">
              <div className="p-4 md:p-6 rounded-2xl bg-[var(--background)] border border-[var(--border)] hover:shadow-lg transition-shadow">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">
                  <AnimatedCounter end={stats.totalResources} suffix="+" />
                </div>
                <p className="text-sm text-[var(--muted-foreground)]">Resources</p>
              </div>
              <div className="p-4 md:p-6 rounded-2xl bg-[var(--background)] border border-[var(--border)] hover:shadow-lg transition-shadow">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">
                  <AnimatedCounter end={stats.totalDownloads} suffix="+" />
                </div>
                <p className="text-sm text-[var(--muted-foreground)]">Downloads</p>
              </div>
              <div className="p-4 md:p-6 rounded-2xl bg-[var(--background)] border border-[var(--border)] hover:shadow-lg transition-shadow">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">
                  <AnimatedCounter end={stats.universities} suffix="+" />
                </div>
                <p className="text-sm text-[var(--muted-foreground)]">Universities</p>
              </div>
              <div className="p-4 md:p-6 rounded-2xl bg-[var(--background)] border border-[var(--border)] hover:shadow-lg transition-shadow">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">
                  <AnimatedCounter end={stats.totalContributors} suffix="+" />
                </div>
                <p className="text-sm text-[var(--muted-foreground)]">Contributors</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Tools Section */}
      <section className="py-16 md:py-24 bg-[var(--muted)]/30">
        <div className="container-wide">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">🚀 Quick Tools</h2>
            <p className="text-[var(--muted-foreground)] max-w-xl mx-auto">
              Useful utilities to supercharge your academic journey
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link href="/tools/photo-resizer" className="group p-6 rounded-2xl bg-[var(--background)] border border-[var(--border)] hover:shadow-xl hover:border-purple-500/50 transition-all hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <ImageIcon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Photo Resizer</h3>
              <p className="text-sm text-[var(--muted-foreground)] mb-3">Resize photos for exam forms instantly</p>
              <span className="inline-flex items-center text-sm font-medium text-purple-600 dark:text-purple-400">
                Try Now <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <Link href="/tools/cgpa-calculator" className="group p-6 rounded-2xl bg-[var(--background)] border border-[var(--border)] hover:shadow-xl hover:border-purple-500/50 transition-all hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Calculator className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">CGPA Calculator</h3>
              <p className="text-sm text-[var(--muted-foreground)] mb-3">Calculate your CGPA/SGPA easily</p>
              <span className="inline-flex items-center text-sm font-medium text-purple-600 dark:text-purple-400">
                Calculate <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <Link href="/request" className="group p-6 rounded-2xl bg-[var(--background)] border border-[var(--border)] hover:shadow-xl hover:border-purple-500/50 transition-all hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Request Paper</h3>
              <p className="text-sm text-[var(--muted-foreground)] mb-3">Can't find it? Request any paper</p>
              <span className="inline-flex items-center text-sm font-medium text-purple-600 dark:text-purple-400">
                Request <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <Link href="/browse" className="group p-6 rounded-2xl bg-[var(--background)] border border-[var(--border)] hover:shadow-xl hover:border-purple-500/50 transition-all hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Search className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Smart Search</h3>
              <p className="text-sm text-[var(--muted-foreground)] mb-3">Find any resource in seconds</p>
              <span className="inline-flex items-center text-sm font-medium text-purple-600 dark:text-purple-400">
                Search <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Resources */}
      <section className="py-16 md:py-24">
        <div className="container-wide">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
                <Clock className="w-7 h-7 text-purple-500" />
                Recently Added
              </h2>
              <p className="text-[var(--muted-foreground)] mt-1">Fresh study materials just uploaded</p>
            </div>
            <Link href="/browse?sort=recent" className="hidden sm:flex items-center gap-2 text-sm font-medium text-purple-600 dark:text-purple-400 hover:underline">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {recentResources.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {recentResources.map((resource: any) => (
                <ResourceCard key={resource.id} resource={resource} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 rounded-2xl border-2 border-dashed border-[var(--border)] bg-[var(--muted)]/30">
              <GraduationCap className="w-12 h-12 mx-auto text-[var(--muted-foreground)] mb-4" />
              <h3 className="text-lg font-semibold mb-2">No resources yet</h3>
              <p className="text-[var(--muted-foreground)] mb-6">Be the first to contribute!</p>
              <a href="https://docs.google.com/forms/d/e/1FAIpQLSeA9uGsUaxKsVxhUsA6_sk0DyxIXSd7pLBmaaYxSKmKKXbLvw/viewform" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white rounded-lg font-medium hover:shadow-lg transition-all">
                <Upload className="w-4 h-4" />
                Upload First Resource
              </a>
            </div>
          )}

          <div className="mt-6 text-center sm:hidden">
            <Link href="/browse?sort=recent" className="inline-flex items-center gap-2 text-sm font-medium text-purple-600 dark:text-purple-400">
              View All Resources <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Leaderboard Preview */}
      <section className="py-16 md:py-24 bg-[var(--muted)]/30">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Info */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                🏆 Top Contributors
              </h2>
              <p className="text-[var(--muted-foreground)] text-lg mb-6">
                Our amazing community members who help fellow students succeed. 
                Upload resources and get featured on the leaderboard!
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                    <Star className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium">Earn Recognition</p>
                    <p className="text-sm text-[var(--muted-foreground)]">Get featured for your contributions</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">Help Fellow Students</p>
                    <p className="text-sm text-[var(--muted-foreground)]">Your uploads help thousands</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium">Build Your Profile</p>
                    <p className="text-sm text-[var(--muted-foreground)]">Showcase your academic spirit</p>
                  </div>
                </div>
              </div>
              <Link href="/leaderboard" className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--foreground)] text-[var(--background)] rounded-lg font-medium hover:opacity-90 transition-all">
                View Full Leaderboard <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Right Side - Features & Community */}
            <div className="space-y-8">
              {/* Notices Section */}
              <NoticesSection />

              {/* Leaderboard Card */}
              <div className="p-6 md:p-8 rounded-2xl bg-[var(--background)] border border-[var(--border)] shadow-xl">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-purple-500" />
                    Top Contributors
                  </h3>
                  <Link href="/leaderboard" className="text-sm font-medium text-purple-600 dark:text-purple-400 hover:underline">
                    View All
                  </Link>
                </div>
                
                <div className="space-y-4">
                {topContributors.slice(0, 5).map((contributor, index) => (
                  <div 
                    key={`${contributor.name}-${index}`}
                    className={`flex items-center gap-4 p-4 rounded-xl transition-colors ${
                      index === 0 ? 'bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 border border-yellow-200 dark:border-yellow-800' :
                      index === 1 ? 'bg-gradient-to-r from-gray-50 to-slate-50 dark:from-gray-900/20 dark:to-slate-900/20 border border-gray-200 dark:border-gray-700' :
                      index === 2 ? 'bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 border border-orange-200 dark:border-orange-800' :
                      'hover:bg-[var(--muted)]'
                    }`}
                  >
                    <div className="text-2xl font-bold w-8 text-center">
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                    </div>
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg">
                      {contributor.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">{contributor.name}</p>
                      <p className="text-sm text-[var(--muted-foreground)]">{contributor.count} uploads</p>
                    </div>
                    <div className="text-right">
                      <TrendingUp className={`w-5 h-5 ${index < 3 ? 'text-green-500' : 'text-[var(--muted-foreground)]'}`} />
                    </div>
                  </div>
                ))}
                {topContributors.length === 0 && (
                  <div className="text-center py-8 text-[var(--muted-foreground)]">
                    <p>No contributors yet. Be the first!</p>
                  </div>
                )}
              </div>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container-wide">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#667eea] to-[#764ba2] p-8 md:p-16 text-center text-white">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
            </div>
            
            <div className="relative">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Ready to Ace Your Exams?
              </h2>
              <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto mb-8">
                Join thousands of students who are already using Campus Vault to prepare smarter, not harder.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/browse"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-purple-600 rounded-xl text-lg font-semibold hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  Start Exploring
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/upload"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur border-2 border-white/30 rounded-xl text-lg font-semibold hover:bg-white/20 transition-all"
                >
                  <Upload className="w-5 h-5" />
                  Contribute Resources
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
