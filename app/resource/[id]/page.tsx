import { getResourceById, getRelatedResources, getDriveDownloadUrl, getDrivePreviewUrl, Resource } from '@/lib/google-sheets'
import { notFound } from 'next/navigation'
import { FileText, Image as ImageIcon, Download, Calendar, BookOpen, ArrowLeft, Share2, User, Building, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import { DownloadButton } from '@/components/download-button'
import { ResourceCard } from '@/components/resource-card'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

type Props = {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const resource = await getResourceById(id)

  if (!resource) {
    return { title: 'Resource Not Found | Campus Vault' }
  }

  const isPYQ = resource.type.toLowerCase().includes('question')
  const typeText = isPYQ ? 'Question Paper' : 'Study Material'

  return {
    title: `${resource.subjectName} ${resource.year ? `(${resource.year})` : ''} - ${typeText} | Campus Vault`,
    description: `Download ${resource.subjectName} ${typeText} for ${resource.branch} ${resource.semester} from ${resource.university}. Free download on Campus Vault.`,
    openGraph: {
      title: `${resource.subjectName} - ${typeText}`,
      description: `${resource.branch} | ${resource.semester} | ${resource.university}`,
    },
  }
}

export default async function ResourcePage({ params }: Props) {
  const { id } = await params
  const resource = await getResourceById(id)

  if (!resource) {
    notFound()
  }

  // Get related resources
  const relatedResources = await getRelatedResources(resource, 3)

  const isPYQ = resource.type.toLowerCase().includes('question')
  const isNotes = resource.type.toLowerCase().includes('notes')
  
  const formattedDate = resource.timestamp 
    ? new Date(resource.timestamp).toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })
    : null

  const downloadUrl = getDriveDownloadUrl(resource.fileUrl)
  const previewUrl = getDrivePreviewUrl(resource.fileUrl)
  const displayTitle = `${resource.subjectName}${resource.year ? ` (${resource.year})` : ''}`

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="border-b border-[var(--border)] bg-[var(--muted)]/30">
        <div className="container-wide py-4">
          <Link 
            href="/browse" 
            className="inline-flex items-center gap-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Browse
          </Link>
        </div>
      </div>

      <div className="container-wide py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-[var(--background)] rounded-2xl border border-[var(--border)] p-6 md:p-8">
              {/* Type Badge */}
              <div className="mb-4">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium ${
                  isPYQ 
                    ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'
                    : isNotes
                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                    : 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                }`}>
                  {isPYQ ? <FileText className="w-4 h-4" /> : <ImageIcon className="w-4 h-4" />}
                  {resource.type}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-2xl md:text-3xl font-bold mb-4">{displayTitle}</h1>

              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--muted-foreground)] mb-6">
                {resource.subjectCode && (
                  <span className="flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" />
                    {resource.subjectCode}
                  </span>
                )}
                {formattedDate && (
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    Added {formattedDate}
                  </span>
                )}
                {resource.uploaderName && (
                  <span className="flex items-center gap-1.5">
                    <User className="w-4 h-4" />
                    By {resource.uploaderName}
                  </span>
                )}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {resource.university && (
                  <span className="px-3 py-1.5 bg-[var(--muted)] rounded-lg text-sm flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5" />
                    {resource.university}
                  </span>
                )}
                {resource.branch && (
                  <span className="px-3 py-1.5 bg-[var(--muted)] rounded-lg text-sm">
                    {resource.branch}
                  </span>
                )}
                {resource.semester && (
                  <span className="px-3 py-1.5 bg-[var(--muted)] rounded-lg text-sm">
                    {resource.semester}
                  </span>
                )}
                {resource.examType && resource.examType !== 'Not Applicable' && (
                  <span className="px-3 py-1.5 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg text-sm">
                    {resource.examType}
                  </span>
                )}
              </div>

              {/* Download Section */}
              <div className="p-6 rounded-xl bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border border-purple-100 dark:border-purple-800">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <h3 className="font-semibold mb-1">Ready to download</h3>
                    <p className="text-sm text-[var(--muted-foreground)]">
                      File hosted on Google Drive
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <a 
                      href={previewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-[var(--border)] rounded-lg text-sm font-medium hover:bg-[var(--muted)] transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Preview
                    </a>
                    <DownloadButton 
                      resourceId={resource.id} 
                      fileUrl={downloadUrl} 
                      fileName={displayTitle}
                    />
                  </div>
                </div>
              </div>

              {/* Additional Notes */}
              {resource.notes && (
                <div className="mt-6 p-4 rounded-xl bg-[var(--muted)]/50 border border-[var(--border)]">
                  <h3 className="font-medium text-sm mb-2">Additional Notes</h3>
                  <p className="text-sm text-[var(--muted-foreground)]">{resource.notes}</p>
                </div>
              )}

              {/* Actions */}
              <div className="mt-6 pt-6 border-t border-[var(--border)] flex items-center gap-4">
                <button className="inline-flex items-center gap-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
                <Link 
                  href="/request"
                  className="inline-flex items-center gap-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                >
                  Request Similar
                </Link>
              </div>
            </div>

            {/* File Preview (iframe) */}
            <div className="mt-8 bg-[var(--background)] rounded-2xl border border-[var(--border)] overflow-hidden">
              <div className="p-4 border-b border-[var(--border)] bg-[var(--muted)]/30">
                <h2 className="font-semibold">File Preview</h2>
              </div>
              <div className="aspect-[4/3] bg-gray-100 dark:bg-gray-900">
                <iframe 
                  src={previewUrl}
                  className="w-full h-full"
                  title="File Preview"
                  allow="autoplay"
                />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Resource Info Card */}
            <div className="bg-[var(--background)] rounded-2xl border border-[var(--border)] p-6">
              <h3 className="font-semibold mb-4">Resource Details</h3>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[var(--muted-foreground)]">Subject</dt>
                  <dd className="font-medium text-right">{resource.subjectName}</dd>
                </div>
                {resource.subjectCode && (
                  <div className="flex justify-between">
                    <dt className="text-[var(--muted-foreground)]">Code</dt>
                    <dd className="font-medium">{resource.subjectCode}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-[var(--muted-foreground)]">Type</dt>
                  <dd className="font-medium">{resource.type}</dd>
                </div>
                {resource.year && (
                  <div className="flex justify-between">
                    <dt className="text-[var(--muted-foreground)]">Year</dt>
                    <dd className="font-medium">{resource.year}</dd>
                  </div>
                )}
                {resource.university && (
                  <div className="flex justify-between">
                    <dt className="text-[var(--muted-foreground)]">University</dt>
                    <dd className="font-medium text-right max-w-[150px] truncate" title={resource.university}>
                      {resource.university.split('(')[0].trim()}
                    </dd>
                  </div>
                )}
                {resource.branch && (
                  <div className="flex justify-between">
                    <dt className="text-[var(--muted-foreground)]">Branch</dt>
                    <dd className="font-medium text-right max-w-[150px] truncate" title={resource.branch}>
                      {resource.branch}
                    </dd>
                  </div>
                )}
                {resource.semester && (
                  <div className="flex justify-between">
                    <dt className="text-[var(--muted-foreground)]">Semester</dt>
                    <dd className="font-medium">{resource.semester}</dd>
                  </div>
                )}
              </dl>
            </div>

            {/* Contribute CTA */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border border-purple-100 dark:border-purple-800">
              <h3 className="font-semibold mb-2">Have similar resources?</h3>
              <p className="text-sm text-[var(--muted-foreground)] mb-4">
                Help other students by uploading your question papers and notes.
              </p>
              <Link 
                href="/upload"
                className="block w-full text-center px-4 py-2.5 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white rounded-lg font-medium hover:shadow-lg transition-all"
              >
                Upload Resource
              </Link>
            </div>
          </div>
        </div>

        {/* Related Resources */}
        {relatedResources.length > 0 && (
          <div className="mt-12">
            <h2 className="text-xl font-bold mb-6">Related Resources</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedResources.map((res: Resource) => (
                <ResourceCard key={res.id} resource={res} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
