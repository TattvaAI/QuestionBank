'use client'

import { useRouter, useSearchParams } from 'next/navigation'

interface SortSelectProps {
  currentSort: string
}

export function SortSelect({ currentSort }: SortSelectProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('sort', e.target.value)
    router.push(`/browse?${params.toString()}`)
  }

  return (
    <select 
      className="text-sm bg-transparent border-none focus:ring-0 cursor-pointer"
      value={currentSort}
      onChange={handleChange}
    >
      <option value="recent">Most Recent</option>
      <option value="popular">Most Popular</option>
    </select>
  )
}
