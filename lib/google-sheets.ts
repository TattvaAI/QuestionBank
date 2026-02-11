// Google Sheets Data Layer for Campus Vault
// This replaces Supabase with a simple Google Sheets backend

import { SHEET_CSV_URL, CACHE_REVALIDATION_TIME } from './constants'

export interface Resource {
    id: string
    timestamp: string
    uploaderName: string
    email: string
    whatsapp: string
    university: string
    branch: string
    semester: string
    subjectName: string
    subjectCode: string
    year: string
    type: string // "Question Paper (PYQ)", "Notes / Study Material", etc.
    examType: string
    fileUrl: string
    notes: string
    status: string // "approved", "pending", "rejected"
}

// Parse CSV text into array of objects
function parseCSV(csvText: string): Record<string, string>[] {
    const lines = csvText.trim().split('\n')
    if (lines.length < 2) return []
    
    // Parse header row
    const headers = parseCSVLine(lines[0])
    
    // Parse data rows
    const data: Record<string, string>[] = []
    for (let i = 1; i < lines.length; i++) {
        const values = parseCSVLine(lines[i])
        const row: Record<string, string> = {}
        headers.forEach((header, index) => {
            row[header] = values[index] || ''
        })
        data.push(row)
    }
    
    return data
}

// Parse a single CSV line (handles quoted fields with commas)
function parseCSVLine(line: string): string[] {
    const result: string[] = []
    let current = ''
    let inQuotes = false
    
    for (let i = 0; i < line.length; i++) {
        const char = line[i]
        
        if (char === '"') {
            if (inQuotes && line[i + 1] === '"') {
                current += '"'
                i++
            } else {
                inQuotes = !inQuotes
            }
        } else if (char === ',' && !inQuotes) {
            result.push(current.trim())
            current = ''
        } else {
            current += char
        }
    }
    
    result.push(current.trim())
    return result
}

// Convert raw sheet row to Resource object
function rowToResource(row: Record<string, string>, index: number): Resource {
    return {
        id: `resource-${index + 1}`,
        timestamp: row['Timestamp'] || '',
        uploaderName: row['Your Name'] || 'Anonymous',
        email: row['Email Address'] || '',
        whatsapp: row['WhatsApp Number (Optional)'] || '',
        university: row['University'] || '',
        branch: row['Branch/Department'] || '',
        semester: row['Semester'] || '',
        subjectName: row['Subject Name'] || '',
        subjectCode: row['Subject Code (if known)'] || '',
        year: row['Year'] || '',
        type: row['Resource Type'] || '',
        examType: row['Exam Type (for Question Papers)'] || '',
        fileUrl: row['Upload Your File'] || '',
        notes: row['Additional Notes (Optional)'] || '',
        status: row['Status']?.toLowerCase() || 'pending', // Default to pending - requires manual approval
    }
}

// Extract Google Drive file ID from various URL formats
export function extractDriveFileId(url: string): string | null {
    if (!url) return null
    
    // Format: https://drive.google.com/open?id=FILE_ID
    let match = url.match(/[?&]id=([a-zA-Z0-9_-]+)/)
    if (match) return match[1]
    
    // Format: https://drive.google.com/file/d/FILE_ID/view
    match = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/)
    if (match) return match[1]
    
    // Format: https://drive.google.com/uc?id=FILE_ID
    match = url.match(/\/uc\?.*id=([a-zA-Z0-9_-]+)/)
    if (match) return match[1]
    
    return null
}

// Convert Google Drive URL to direct download/preview URL
export function getDriveDownloadUrl(url: string): string {
    const fileId = extractDriveFileId(url)
    if (fileId) {
        return `https://drive.google.com/uc?export=download&id=${fileId}`
    }
    return url
}

// Convert Google Drive URL to preview URL
export function getDrivePreviewUrl(url: string): string {
    const fileId = extractDriveFileId(url)
    if (fileId) {
        return `https://drive.google.com/file/d/${fileId}/preview`
    }
    return url
}

// Fetch all resources from Google Sheet
export async function fetchResources(): Promise<Resource[]> {
    try {
        const response = await fetch(SHEET_CSV_URL, {
            next: { revalidate: CACHE_REVALIDATION_TIME }
        })
        
        if (!response.ok) {
            console.error('Failed to fetch Google Sheet:', response.status)
            return []
        }
        
        const csvText = await response.text()
        const rows = parseCSV(csvText)
        
        return rows
            .map((row, index) => rowToResource(row, index))
            .filter(resource => resource.fileUrl) // Only include rows with files
    } catch (error) {
        console.error('Error fetching resources:', error)
        return []
    }
}

// Get approved resources only
export async function getApprovedResources(): Promise<Resource[]> {
    const resources = await fetchResources()
    return resources.filter(r => r.status === 'approved')
}

// Get recent resources (sorted by timestamp, newest first)
export async function getRecentResources(limit: number = 10): Promise<Resource[]> {
    const resources = await getApprovedResources()
    return resources
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
        .slice(0, limit)
}

// Get resource by ID
export async function getResourceById(id: string): Promise<Resource | null> {
    const resources = await getApprovedResources()
    return resources.find(r => r.id === id) || null
}

// Search resources
export async function searchResources(query: string): Promise<Resource[]> {
    const resources = await getApprovedResources()
    const lowerQuery = query.toLowerCase()
    
    return resources.filter(r => 
        r.subjectName.toLowerCase().includes(lowerQuery) ||
        r.subjectCode.toLowerCase().includes(lowerQuery) ||
        r.university.toLowerCase().includes(lowerQuery) ||
        r.branch.toLowerCase().includes(lowerQuery) ||
        r.uploaderName.toLowerCase().includes(lowerQuery)
    )
}

// Filter resources
export interface FilterOptions {
    university?: string
    branch?: string
    semester?: string
    year?: string
    type?: string
    search?: string
}

export async function filterResources(filters: FilterOptions): Promise<Resource[]> {
    let resources = await getApprovedResources()
    
    if (filters.university) {
        resources = resources.filter(r => 
            r.university.toLowerCase().includes(filters.university!.toLowerCase())
        )
    }
    
    if (filters.branch) {
        resources = resources.filter(r => 
            r.branch.toLowerCase().includes(filters.branch!.toLowerCase())
        )
    }
    
    if (filters.semester) {
        resources = resources.filter(r => 
            r.semester.includes(filters.semester!)
        )
    }
    
    if (filters.year) {
        resources = resources.filter(r => r.year === filters.year)
    }
    
    if (filters.type) {
        resources = resources.filter(r => 
            r.type.toLowerCase().includes(filters.type!.toLowerCase())
        )
    }
    
    if (filters.search) {
        const query = filters.search.toLowerCase()
        resources = resources.filter(r => 
            r.subjectName.toLowerCase().includes(query) ||
            r.subjectCode.toLowerCase().includes(query) ||
            r.uploaderName.toLowerCase().includes(query)
        )
    }
    
    return resources
}

// Get unique values for filters
export async function getFilterOptions(): Promise<{
    universities: string[]
    branches: string[]
    semesters: string[]
    years: string[]
    types: string[]
}> {
    const resources = await getApprovedResources()
    
    const unique = (arr: string[]) => [...new Set(arr.filter(Boolean))].sort()
    
    return {
        universities: unique(resources.map(r => r.university)),
        branches: unique(resources.map(r => r.branch)),
        semesters: unique(resources.map(r => r.semester)),
        years: unique(resources.map(r => r.year)).reverse(), // Newest first
        types: unique(resources.map(r => r.type)),
    }
}

// Get stats
export async function getStats(): Promise<{
    totalResources: number
    totalDownloads: number
    totalContributors: number
    universities: number
}> {
    const resources = await getApprovedResources()
    const uniqueContributors = new Set(resources.map(r => r.email || r.uploaderName))
    const uniqueUniversities = new Set(resources.map(r => r.university).filter(Boolean))
    
    return {
        totalResources: resources.length,
        totalDownloads: resources.length * 47, // Estimated (you can track this separately)
        totalContributors: uniqueContributors.size,
        universities: uniqueUniversities.size || 1,
    }
}

// Get top contributors
export async function getTopContributors(limit: number = 10): Promise<{
    name: string
    count: number
    university: string
}[]> {
    const resources = await getApprovedResources()
    
    const contributorMap = new Map<string, { count: number; university: string }>()
    
    resources.forEach(r => {
        const name = r.uploaderName || 'Anonymous'
        const existing = contributorMap.get(name)
        if (existing) {
            existing.count++
        } else {
            contributorMap.set(name, { count: 1, university: r.university })
        }
    })
    
    return Array.from(contributorMap.entries())
        .map(([name, data]) => ({ name, ...data }))
        .sort((a, b) => b.count - a.count)
        .slice(0, limit)
}

// Get related resources (same subject or branch)
export async function getRelatedResources(resource: Resource, limit: number = 5): Promise<Resource[]> {
    const resources = await getApprovedResources()
    
    return resources
        .filter(r => r.id !== resource.id)
        .filter(r => 
            r.subjectName === resource.subjectName ||
            (r.branch === resource.branch && r.semester === resource.semester)
        )
        .slice(0, limit)
}

// Notices & Announcements
export interface Notice {
    id: string
    title: string
    content: string
    date: string
    type: 'info' | 'warning' | 'new' | 'event'
    link?: string
}

export async function getNotices(): Promise<Notice[]> {
    try {
        // For now, let's treat anything with type "NOTICE" or "ANNOUNCEMENT" 
        // in the main sheet as a notice for simplicity.
        const resources = await getApprovedResources()
        return resources
            .filter(r => r.type?.toUpperCase() === 'NOTICE' || r.type?.toUpperCase() === 'ANNOUNCEMENT')
            .map(r => ({
                id: r.id,
                title: r.subjectName,
                content: `Update regarding ${r.subjectName} for ${r.university} students.`,
                date: r.timestamp,
                type: 'info' as const,
                link: `/resource/${r.id}`
            }))
            .reverse() // Latest first
    } catch (error) {
        console.error('Error fetching notices:', error)
        return []
    }
}
