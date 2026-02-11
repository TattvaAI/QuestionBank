import { Trophy, Medal, TrendingUp, Upload, Star, Crown, Award } from 'lucide-react'
import Link from 'next/link'
import { getTopContributors, getStats } from '@/lib/google-sheets'

export const metadata = {
  title: 'Leaderboard | Campus Vault',
  description: 'See our top contributors who help students succeed.',
}

export const dynamic = 'force-dynamic'

export default async function LeaderboardPage() {
  const [contributors, stats] = await Promise.all([
    getTopContributors(20),
    getStats(),
  ])

  // Get initials for avatar
  const getInitial = (name: string) => name.charAt(0).toUpperCase()

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 dark:from-amber-950/30 dark:via-orange-950/30 dark:to-yellow-950/30">
        <div className="absolute inset-0 dot-pattern opacity-50" />
        <div className="container-wide relative py-16 md:py-24 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 mb-6">
            <Trophy className="w-4 h-4" />
            <span className="text-sm font-medium">Hall of Fame</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            🏆 Top Contributors
          </h1>
          <p className="text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">
            Celebrating the amazing students who help fellow learners succeed. 
            Upload resources and join the leaderboard!
          </p>
        </div>
      </section>

      <div className="container-wide py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Leaderboard */}
          <div className="lg:col-span-2">
            {/* Top 3 Podium */}
            {contributors.length >= 3 ? (
              <div className="grid grid-cols-3 gap-4 mb-8">
                {/* 2nd Place */}
                <div className="order-1 mt-8">
                  <div className="bg-gradient-to-b from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 text-center border-2 border-gray-300 dark:border-gray-700">
                    <div className="text-4xl mb-2">🥈</div>
                    <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-gray-400 to-gray-500 flex items-center justify-center text-2xl text-white font-bold mb-3">
                      {getInitial(contributors[1]?.name || 'A')}
                    </div>
                    <h3 className="font-semibold truncate">{contributors[1]?.name || 'TBD'}</h3>
                    <p className="text-sm text-[var(--muted-foreground)]">{contributors[1]?.count || 0} uploads</p>
                  </div>
                </div>

                {/* 1st Place */}
                <div className="order-2">
                  <div className="bg-gradient-to-b from-yellow-100 to-amber-200 dark:from-yellow-900/50 dark:to-amber-900/50 rounded-2xl p-6 text-center border-2 border-yellow-400 dark:border-yellow-600 shadow-xl shadow-yellow-500/20">
                    <Crown className="w-8 h-8 mx-auto text-yellow-600 mb-2" />
                    <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center text-3xl text-white font-bold mb-3 ring-4 ring-yellow-300">
                      {getInitial(contributors[0]?.name || 'A')}
                    </div>
                    <h3 className="font-bold text-lg truncate">{contributors[0]?.name || 'TBD'}</h3>
                    <p className="text-sm text-[var(--muted-foreground)]">{contributors[0]?.count || 0} uploads</p>
                    <div className="mt-3 inline-flex items-center gap-1 px-3 py-1 bg-yellow-200 dark:bg-yellow-800 rounded-full text-xs font-medium text-yellow-800 dark:text-yellow-200">
                      <Star className="w-3 h-3" /> Top Contributor
                    </div>
                  </div>
                </div>

                {/* 3rd Place */}
                <div className="order-3 mt-12">
                  <div className="bg-gradient-to-b from-orange-100 to-amber-200 dark:from-orange-900/50 dark:to-amber-900/50 rounded-2xl p-6 text-center border-2 border-orange-300 dark:border-orange-700">
                    <div className="text-4xl mb-2">🥉</div>
                    <div className="w-14 h-14 mx-auto rounded-full bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center text-xl text-white font-bold mb-3">
                      {getInitial(contributors[2]?.name || 'A')}
                    </div>
                    <h3 className="font-semibold truncate text-sm">{contributors[2]?.name || 'TBD'}</h3>
                    <p className="text-xs text-[var(--muted-foreground)]">{contributors[2]?.count || 0} uploads</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mb-8 p-8 rounded-2xl bg-[var(--muted)]/30 border border-[var(--border)] text-center">
                <Trophy className="w-12 h-12 mx-auto text-[var(--muted-foreground)] mb-4" />
                <h3 className="font-semibold mb-2">Leaderboard Coming Soon!</h3>
                <p className="text-sm text-[var(--muted-foreground)]">Be among the first to contribute and claim your spot.</p>
              </div>
            )}

            {/* Full List */}
            <div className="bg-[var(--background)] rounded-2xl border border-[var(--border)] overflow-hidden">
              <div className="p-4 border-b border-[var(--border)] bg-[var(--muted)]/30">
                <h2 className="font-semibold flex items-center gap-2">
                  <Medal className="w-5 h-5 text-purple-500" />
                  All Contributors
                </h2>
              </div>
              <div className="divide-y divide-[var(--border)]">
                {contributors.length > 0 ? contributors.map((contributor, index) => (
                  <div
                    key={`${contributor.name}-${index}`}
                    className="flex items-center gap-4 p-4 hover:bg-[var(--muted)]/50 transition-colors"
                  >
                    <div className="w-8 text-center font-bold text-lg">
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                    </div>
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xl text-white font-bold">
                      {getInitial(contributor.name)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">{contributor.name}</p>
                      <p className="text-sm text-[var(--muted-foreground)]">
                        {contributor.count} resources uploaded
                        {contributor.university && ` • ${contributor.university.split('(')[0].trim()}`}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {index < 3 && (
                        <TrendingUp className="w-5 h-5 text-green-500" />
                      )}
                    </div>
                  </div>
                )) : (
                  <div className="p-8 text-center text-[var(--muted-foreground)]">
                    <p>No contributors yet. Be the first!</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Join CTA */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-white">
              <Award className="w-10 h-10 mb-4" />
              <h3 className="text-xl font-bold mb-2">Want to be here?</h3>
              <p className="text-sm opacity-90 mb-4">
                Upload study materials and help fellow students. Get featured on the leaderboard!
              </p>
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSeA9uGsUaxKsVxhUsA6_sk0DyxIXSd7pLBmaaYxSKmKKXbLvw/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white text-purple-600 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                <Upload className="w-4 h-4" />
                Start Contributing
              </a>
            </div>

            {/* Stats */}
            <div className="p-6 rounded-2xl bg-[var(--background)] border border-[var(--border)]">
              <h3 className="font-semibold mb-4">Community Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--muted-foreground)]">Total Resources</span>
                  <span className="font-bold">{stats.totalResources}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--muted-foreground)]">Total Downloads</span>
                  <span className="font-bold">{stats.totalDownloads}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--muted-foreground)]">Contributors</span>
                  <span className="font-bold">{stats.totalContributors}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--muted-foreground)]">Universities</span>
                  <span className="font-bold">{stats.universities}</span>
                </div>
              </div>
            </div>

            {/* How it works */}
            <div className="p-6 rounded-2xl bg-[var(--muted)]/30 border border-[var(--border)]">
              <h3 className="font-semibold mb-4">How to Rank Up</h3>
              <ol className="space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400 flex items-center justify-center text-xs font-bold flex-shrink-0">1</span>
                  <span>Upload quality study materials</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400 flex items-center justify-center text-xs font-bold flex-shrink-0">2</span>
                  <span>Help cover multiple subjects</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400 flex items-center justify-center text-xs font-bold flex-shrink-0">3</span>
                  <span>Get featured on the leaderboard!</span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
