import { Bell, ChevronRight, ExternalLink, Info } from 'lucide-react'
import Link from 'next/link'
import { getNotices } from '@/lib/google-sheets'

export async function NoticesSection() {
    const notices = await getNotices()

    if (notices.length === 0) return null

    return (
        <div className="bg-[var(--background)] rounded-2xl border border-[var(--border)] overflow-hidden">
            <div className="p-4 border-b border-[var(--border)] bg-[var(--muted)]/50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Bell className="w-5 h-5 text-purple-500" />
                    <h2 className="font-bold">Notices & Announcements</h2>
                </div>
            </div>
            <div className="divide-y divide-[var(--border)] max-h-[400px] overflow-y-auto">
                {notices.map((notice) => (
                    <div key={notice.id} className="p-4 hover:bg-[var(--muted)]/30 transition-colors">
                        <div className="flex gap-4">
                            <div className="mt-1 w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0">
                                <Info className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3 className="font-semibold text-sm mb-1 leading-tight">{notice.title}</h3>
                                <p className="text-xs text-[var(--muted-foreground)] mb-2 line-clamp-2">
                                    {notice.content}
                                </p>
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] uppercase tracking-wider font-medium text-[var(--muted-foreground)]">
                                        {notice.date}
                                    </span>
                                    {notice.link && (
                                        <Link 
                                            href={notice.link}
                                            className="text-xs font-medium text-purple-600 dark:text-purple-400 flex items-center gap-1 hover:underline"
                                        >
                                            View <ChevronRight className="w-3 h-3" />
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="p-3 bg-[var(--muted)]/20 text-center">
                <Link href="/notices" className="text-xs font-medium text-[var(--muted-foreground)] hover:text-purple-600 transition-colors">
                    View All Announcements
                </Link>
            </div>
        </div>
    )
}
