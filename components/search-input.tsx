'use client'

import { Search, X } from 'lucide-react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useDebouncedCallback } from 'use-debounce'
import { useState } from 'react'

export function SearchInput() {
    const searchParams = useSearchParams()
    const { replace } = useRouter()
    const [value, setValue] = useState(searchParams.get('search')?.toString() || '')

    const handleSearch = useDebouncedCallback((term: string) => {
        const params = new URLSearchParams(searchParams)
        if (term) {
            params.set('search', term)
        } else {
            params.delete('search')
        }
        
        // If we're not on the browse page, redirect to it
        if (window.location.pathname !== '/browse') {
            replace(`/browse?${params.toString()}`)
        } else {
            replace(`/browse?${params.toString()}`)
        }
    }, 300)

    const clearSearch = () => {
        setValue('')
        handleSearch('')
    }

    return (
        <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--muted-foreground)]" />
            <input
                type="text"
                placeholder="Search resources by title, subject, or code..."
                value={value}
                onChange={(e) => {
                    setValue(e.target.value)
                    handleSearch(e.target.value)
                }}
                className="w-full pl-12 pr-12 py-3.5 bg-[var(--background)] border border-[var(--border)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all placeholder:text-[var(--muted-foreground)]"
            />
            {value && (
                <button
                    onClick={clearSearch}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-[var(--muted)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                >
                    <X className="w-4 h-4" />
                </button>
            )}
        </div>
    )
}
