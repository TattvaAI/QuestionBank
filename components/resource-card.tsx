import { FileText, Image as ImageIcon, Download, Clock, User, Building } from 'lucide-react'
import { DownloadButton } from './download-button'
import clsx from 'clsx'
import Link from 'next/link'
import { Resource, getDriveDownloadUrl } from '@/lib/google-sheets'

export function ResourceCard({ resource }: { resource: Resource }) {
    const isPYQ = resource.type.toLowerCase().includes('question')
    const isNotes = resource.type.toLowerCase().includes('notes')
    
    const icon = isPYQ 
        ? <FileText className="w-5 h-5 text-orange-500" /> 
        : isNotes 
        ? <ImageIcon className="w-5 h-5 text-blue-500" />
        : <FileText className="w-5 h-5 text-purple-500" />

    const formatDate = (dateString?: string) => {
        if (!dateString) return null
        const date = new Date(dateString)
        const now = new Date()
        const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))
        
        if (diffDays === 0) return 'Today'
        if (diffDays === 1) return 'Yesterday'
        if (diffDays < 7) return `${diffDays} days ago`
        if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }

    // Generate a display title
    const displayTitle = resource.subjectName + (resource.year ? ` (${resource.year})` : '')
    
    // Get type badge text
    const getTypeBadge = () => {
        if (isPYQ) return 'PYQ'
        if (isNotes) return 'Notes'
        if (resource.type.toLowerCase().includes('syllabus')) return 'Syllabus'
        if (resource.type.toLowerCase().includes('lab')) return 'Lab'
        return 'Resource'
    }

    const downloadUrl = getDriveDownloadUrl(resource.fileUrl)

    return (
        <div className="group relative bg-[var(--background)] border border-[var(--border)] rounded-2xl p-5 hover:shadow-lg hover:border-purple-500/30 transition-all hover:-translate-y-1">
            {/* Clickable overlay for navigation */}
            <Link href={`/resource/${resource.id}`} className="absolute inset-0 z-10" aria-label={`View ${displayTitle}`} />
            
            {/* Type Badge */}
            <div className="absolute top-4 right-4 z-0">
                <span className={clsx(
                    "text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide",
                    isPYQ 
                        ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white" 
                        : isNotes
                        ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                        : "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                )}>
                    {getTypeBadge()}
                </span>
            </div>

            {/* Icon & Title */}
            <div className="flex items-start gap-3 pr-16">
                <div className={clsx(
                    "p-2.5 rounded-xl shrink-0 transition-transform group-hover:scale-110",
                    isPYQ 
                        ? "bg-orange-100 dark:bg-orange-900/30" 
                        : isNotes
                        ? "bg-blue-100 dark:bg-blue-900/30"
                        : "bg-purple-100 dark:bg-purple-900/30"
                )}>
                    {icon}
                </div>
                <div className="min-w-0">
                    <h3 className="font-semibold text-[var(--foreground)] line-clamp-2 leading-tight" title={displayTitle}>
                        {displayTitle}
                    </h3>
                    <p className="text-xs text-[var(--muted-foreground)] mt-1.5 flex items-center gap-1.5">
                        {resource.subjectCode && (
                            <>
                                <span className="font-medium text-[var(--foreground)]">{resource.subjectCode}</span>
                                <span>•</span>
                            </>
                        )}
                        <span className="truncate">{resource.branch}</span>
                    </p>
                </div>
            </div>

            {/* Meta Info */}
            <div className="mt-4 flex items-center gap-2 flex-wrap text-xs text-[var(--muted-foreground)]">
                {resource.semester && (
                    <span className="px-2 py-1 bg-[var(--muted)] rounded-md">
                        {resource.semester}
                    </span>
                )}
                {resource.university && (
                    <span className="px-2 py-1 bg-[var(--muted)] rounded-md truncate max-w-[120px]" title={resource.university}>
                        {resource.university.split('(')[0].trim().substring(0, 15)}
                    </span>
                )}
                {resource.examType && resource.examType !== 'Not Applicable' && (
                    <span className="px-2 py-1 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-md text-[10px]">
                        {resource.examType.replace(' (Main)', '')}
                    </span>
                )}
            </div>

            {/* Footer */}
            <div className="mt-4 pt-4 border-t border-[var(--border)] flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs text-[var(--muted-foreground)]">
                    {resource.uploaderName && (
                        <span className="flex items-center gap-1" title={`Uploaded by ${resource.uploaderName}`}>
                            <User className="w-3.5 h-3.5" />
                            <span className="truncate max-w-[80px]">{resource.uploaderName.split(' ')[0]}</span>
                        </span>
                    )}
                    {resource.timestamp && (
                        <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {formatDate(resource.timestamp)}
                        </span>
                    )}
                </div>
                <div className="relative z-20">
                    <DownloadButton 
                        resourceId={resource.id} 
                        fileUrl={downloadUrl} 
                        fileName={displayTitle} 
                    />
                </div>
            </div>
        </div>
    )
}
