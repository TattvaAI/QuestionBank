'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { ChevronRight, ChevronDown, Folder, BookOpen } from 'lucide-react'
import { useState } from 'react'
import clsx from 'clsx'

type Subject = {
    id: string
    name: string
    code: string
    branch: string
    semester: number
}

export function Sidebar({ subjects }: { subjects: Subject[] }) {
    const searchParams = useSearchParams()
    const currentBranch = searchParams.get('branch')
    const currentSemester = searchParams.get('semester')
    const currentSubject = searchParams.get('subjectId')

    // Group by Branch -> Semester
    const tree = subjects.reduce((acc, subject) => {
        if (!acc[subject.branch]) acc[subject.branch] = {}
        if (!acc[subject.branch][subject.semester]) acc[subject.branch][subject.semester] = []
        acc[subject.branch][subject.semester].push(subject)
        return acc
    }, {} as Record<string, Record<number, Subject[]>>)

    return (
        <aside className="w-64 border-r border-gray-100 bg-gray-50/50 min-h-screen p-4 hidden md:block overflow-y-auto fixed left-0 top-0 bottom-0">
            <div className="mb-8 px-2">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
                    <BookOpen className="w-6 h-6" />
                    <span>VAULT</span>
                </Link>
            </div>

            <nav className="space-y-6">
                {Object.entries(tree).map(([branch, semesters]) => (
                    <div key={branch}>
                        <h3 className="px-2 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                            {branch}
                        </h3>
                        <div className="space-y-1">
                            {Object.entries(semesters).map(([sem, subjects]) => {
                                const semester = parseInt(sem)
                                const isActiveSem = currentBranch === branch && currentSemester === sem
                                const subjectsVisible = isActiveSem // For now, keep it simple: always expand active or simple list
                                // User requirement: Filter Tree Sidebar: Branch -> Semester -> Subject

                                return (
                                    <div key={sem} className="group">
                                        <Link
                                            href={`/?branch=${encodeURIComponent(branch)}&semester=${sem}`}
                                            className={clsx(
                                                "flex items-center justify-between px-2 py-1.5 rounded-md text-sm transition-colors",
                                                isActiveSem ? "bg-white shadow-sm text-black font-medium" : "text-gray-600 hover:bg-gray-100"
                                            )}
                                        >
                                            <span className="flex items-center gap-2">
                                                <Folder className={clsx("w-4 h-4", isActiveSem ? "text-orange-500 fill-orange-500" : "text-gray-400")} />
                                                Semester {sem}
                                            </span>
                                        </Link>

                                        {isActiveSem && (
                                            <div className="ml-4 mt-1 space-y-0.5 border-l border-gray-200 pl-2">
                                                {subjects.map(sub => (
                                                    <Link
                                                        key={sub.id}
                                                        href={`/?branch=${encodeURIComponent(branch)}&semester=${sem}&subjectId=${sub.id}`}
                                                        className={clsx(
                                                            "block px-2 py-1 rounded text-xs truncate transition-colors",
                                                            currentSubject === sub.id ? "text-black font-semibold bg-gray-100" : "text-gray-500 hover:text-black"
                                                        )}
                                                    >
                                                        {sub.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                ))}
            </nav>

        </aside>
    )
}
