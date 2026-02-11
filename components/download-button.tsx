'use client'

import { Download } from 'lucide-react'
import { toast } from 'sonner'

export function DownloadButton({
    resourceId,
    fileUrl,
    fileName
}: {
    resourceId: string
    fileUrl: string
    fileName: string
}) {
    const handleDownload = async () => {
        try {
            const toastId = toast.loading('Opening download...')
            
            // For Google Drive files, open in new tab (direct download)
            // Google Drive handles the download
            window.open(fileUrl, '_blank')

            toast.dismiss(toastId)
            toast.success('Download started!')
        } catch (e) {
            console.error(e)
            toast.error('Failed to download')
        }
    }

    return (
        <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 text-sm font-medium text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-900/30 px-3 py-1.5 rounded-lg transition-colors"
        >
            <Download className="w-4 h-4" />
            Download
        </button>
    )
}
