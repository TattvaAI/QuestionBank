import { getNotices } from '@/lib/google-sheets'
import { Bell, Info, Calendar, ExternalLink, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function NoticesPage() {
    const notices = await getNotices()

    return (
        <div className="min-h-screen bg-[var(--background)] py-12 md:py-20">
            <div className="container-wide max-w-4xl">
                <Link 
                    href="/"
                    className="inline-flex items-center gap-2 text-sm text-[var(--muted-foreground)] hover:text-purple-600 transition-colors mb-8"
                >
                    <ArrowLeft className="w-4 h-4" /> Back to Home
                </Link>

                <div className="flex items-center gap-4 mb-12">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-lg">
                        <Bell className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-bold mb-2">Notice Board</h1>
                        <p className="text-[var(--muted-foreground)]">Important announcements and academic updates</p>
                    </div>
                </div>

                <div className="grid gap-6">
                    {notices.length > 0 ? notices.map((notice) => (
                        <div key={notice.id} className="group p-6 md:p-8 rounded-2xl bg-[var(--background)] border border-[var(--border)] hover:border-purple-500/50 hover:shadow-xl transition-all">
                            <div className="flex flex-col md:flex-row md:items-start gap-6">
                                <div className="hidden md:flex shrink-0 w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 items-center justify-center">
                                    <Info className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-3">
                                        <Calendar className="w-3 h-3" />
                                        {notice.date}
                                    </div>
                                    <h2 className="text-xl font-bold mb-3 group-hover:text-purple-600 transition-colors">
                                        {notice.title}
                                    </h2>
                                    <p className="text-[var(--muted-foreground)] leading-relaxed mb-6">
                                        {notice.content}
                                    </p>
                                    {notice.link && (
                                        <Link 
                                            href={notice.link}
                                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--muted)] hover:bg-purple-600 hover:text-white transition-all font-medium text-sm"
                                        >
                                            View Details <ExternalLink className="w-4 h-4" />
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </div>
                    )) : (
                        <div className="text-center py-20 bg-[var(--muted)]/20 rounded-3xl border border-dashed border-[var(--border)]">
                            <div className="w-16 h-16 rounded-full bg-[var(--muted)] flex items-center justify-center mx-auto mb-4">
                                <Bell className="w-8 h-8 text-[var(--muted-foreground)]" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">No active notices</h3>
                            <p className="text-[var(--muted-foreground)]">Everything is up to date! Check back later.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
