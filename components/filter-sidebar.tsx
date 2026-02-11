'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Filter, ChevronDown, X, Building, GitBranch, BookOpen, FileText } from 'lucide-react'
import { useState } from 'react'
import clsx from 'clsx'

interface FilterSidebarProps {
  universities: string[]
  branches: string[]
  semesters: string[]
  types: string[]
  currentUniversity?: string
  currentBranch?: string
  currentSemester?: string
  currentType?: string
  currentSort?: string
}

export function FilterSidebar({
  universities,
  branches,
  semesters,
  types,
  currentUniversity,
  currentBranch,
  currentSemester,
  currentType,
  currentSort,
}: FilterSidebarProps) {
  const searchParams = useSearchParams()
  const [expandedSections, setExpandedSections] = useState({
    type: true,
    university: true,
    branch: true,
    semester: true,
  })

  const buildUrl = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    return `/browse?${params.toString()}`
  }

  const clearAllFilters = () => {
    return '/browse'
  }

  const hasFilters = currentUniversity || currentBranch || currentSemester || currentType

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }))
  }

  // Short labels for types
  const getTypeLabel = (type: string) => {
    if (type.toLowerCase().includes('question')) return 'PYQs'
    if (type.toLowerCase().includes('notes')) return 'Notes'
    if (type.toLowerCase().includes('syllabus')) return 'Syllabus'
    if (type.toLowerCase().includes('lab')) return 'Lab Files'
    return type
  }

  return (
    <div className="space-y-6 p-4 bg-[var(--background)] rounded-2xl border border-[var(--border)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5" />
          <h2 className="font-semibold">Filters</h2>
        </div>
        {hasFilters && (
          <Link
            href={clearAllFilters()}
            className="text-xs text-red-500 hover:text-red-600 flex items-center gap-1"
          >
            <X className="w-3 h-3" />
            Clear all
          </Link>
        )}
      </div>

      {/* Type Filter */}
      {types.length > 0 && (
        <div className="space-y-3">
          <button
            onClick={() => toggleSection('type')}
            className="flex items-center justify-between w-full text-sm font-medium"
          >
            <span className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Type
            </span>
            <ChevronDown className={clsx("w-4 h-4 transition-transform", expandedSections.type && "rotate-180")} />
          </button>
          {expandedSections.type && (
            <div className="flex flex-wrap gap-2">
              <Link
                href={buildUrl('type', null)}
                className={clsx(
                  "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
                  !currentType
                    ? "bg-[var(--foreground)] text-[var(--background)]"
                    : "bg-[var(--muted)] hover:bg-[var(--border)]"
                )}
              >
                All
              </Link>
              {types.map((type) => (
                <Link
                  key={type}
                  href={buildUrl('type', type)}
                  className={clsx(
                    "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
                    currentType === type
                      ? type.toLowerCase().includes('question') 
                        ? "bg-orange-500 text-white"
                        : type.toLowerCase().includes('notes')
                        ? "bg-blue-500 text-white"
                        : "bg-purple-500 text-white"
                      : type.toLowerCase().includes('question')
                      ? "bg-orange-50 text-orange-700 hover:bg-orange-100 dark:bg-orange-900/30 dark:text-orange-400"
                      : type.toLowerCase().includes('notes')
                      ? "bg-blue-50 text-blue-700 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400"
                      : "bg-purple-50 text-purple-700 hover:bg-purple-100 dark:bg-purple-900/30 dark:text-purple-400"
                  )}
                >
                  {getTypeLabel(type)}
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {/* University Filter */}
      {universities.length > 0 && (
        <div className="space-y-3">
          <button
            onClick={() => toggleSection('university')}
            className="flex items-center justify-between w-full text-sm font-medium"
          >
            <span className="flex items-center gap-2">
              <Building className="w-4 h-4" />
              University
            </span>
            <ChevronDown className={clsx("w-4 h-4 transition-transform", expandedSections.university && "rotate-180")} />
          </button>
          {expandedSections.university && (
            <div className="space-y-1">
              <Link
                href={buildUrl('university', null)}
                className={clsx(
                  "block px-3 py-2 rounded-lg text-sm transition-colors",
                  !currentUniversity
                    ? "bg-[var(--muted)] font-medium"
                    : "hover:bg-[var(--muted)]"
                )}
              >
                All Universities
              </Link>
              {universities.map((uni) => (
                <Link
                  key={uni}
                  href={buildUrl('university', uni)}
                  className={clsx(
                    "block px-3 py-2 rounded-lg text-sm transition-colors truncate",
                    currentUniversity === uni
                      ? "bg-[var(--muted)] font-medium"
                      : "hover:bg-[var(--muted)]"
                  )}
                  title={uni}
                >
                  {uni}
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Branch Filter */}
      {branches.length > 0 && (
        <div className="space-y-3">
          <button
            onClick={() => toggleSection('branch')}
            className="flex items-center justify-between w-full text-sm font-medium"
          >
            <span className="flex items-center gap-2">
              <GitBranch className="w-4 h-4" />
              Branch
            </span>
            <ChevronDown className={clsx("w-4 h-4 transition-transform", expandedSections.branch && "rotate-180")} />
          </button>
          {expandedSections.branch && (
            <div className="space-y-1 max-h-48 overflow-y-auto">
              <Link
                href={buildUrl('branch', null)}
                className={clsx(
                  "block px-3 py-2 rounded-lg text-sm transition-colors",
                  !currentBranch
                    ? "bg-[var(--muted)] font-medium"
                    : "hover:bg-[var(--muted)]"
                )}
              >
                All Branches
              </Link>
              {branches.map((branch) => (
                <Link
                  key={branch}
                  href={buildUrl('branch', branch)}
                  className={clsx(
                    "block px-3 py-2 rounded-lg text-sm transition-colors truncate",
                    currentBranch === branch
                      ? "bg-[var(--muted)] font-medium"
                      : "hover:bg-[var(--muted)]"
                  )}
                  title={branch}
                >
                  {branch}
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Semester Filter */}
      {semesters.length > 0 && (
        <div className="space-y-3">
          <button
            onClick={() => toggleSection('semester')}
            className="flex items-center justify-between w-full text-sm font-medium"
          >
            <span className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Semester
            </span>
            <ChevronDown className={clsx("w-4 h-4 transition-transform", expandedSections.semester && "rotate-180")} />
          </button>
          {expandedSections.semester && (
            <div className="flex flex-wrap gap-2">
              <Link
                href={buildUrl('semester', null)}
                className={clsx(
                  "w-10 h-10 flex items-center justify-center rounded-lg text-sm font-medium transition-colors",
                  !currentSemester
                    ? "bg-[var(--foreground)] text-[var(--background)]"
                    : "bg-[var(--muted)] hover:bg-[var(--border)]"
                )}
              >
                All
              </Link>
              {semesters.map((sem) => {
                // Extract just the number from "1st Semester", "2nd Semester", etc.
                const semNum = sem.replace(/[^0-9]/g, '')
                return (
                  <Link
                    key={sem}
                    href={buildUrl('semester', sem)}
                    className={clsx(
                      "w-10 h-10 flex items-center justify-center rounded-lg text-sm font-medium transition-colors",
                      currentSemester === sem
                        ? "bg-[var(--foreground)] text-[var(--background)]"
                        : "bg-[var(--muted)] hover:bg-[var(--border)]"
                    )}
                    title={sem}
                  >
                    {semNum || sem}
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
