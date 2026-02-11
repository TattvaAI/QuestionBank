'use client'

import { useState } from 'react'
import { Calculator, Plus, Trash2, RotateCcw, Download } from 'lucide-react'
import Link from 'next/link'

type Subject = {
  id: string
  name: string
  credits: number
  grade: string
}

const gradePoints: Record<string, number> = {
  'O': 10,
  'A+': 9,
  'A': 8,
  'B+': 7,
  'B': 6,
  'C': 5,
  'P': 4,
  'F': 0,
}

const gradeOptions = Object.keys(gradePoints)

export default function CGPACalculatorPage() {
  const [subjects, setSubjects] = useState<Subject[]>([
    { id: '1', name: '', credits: 3, grade: 'A' },
    { id: '2', name: '', credits: 3, grade: 'A' },
    { id: '3', name: '', credits: 3, grade: 'A' },
  ])
  const [previousCGPA, setPreviousCGPA] = useState('')
  const [previousCredits, setPreviousCredits] = useState('')

  const addSubject = () => {
    setSubjects([
      ...subjects,
      { id: Date.now().toString(), name: '', credits: 3, grade: 'A' },
    ])
  }

  const removeSubject = (id: string) => {
    if (subjects.length > 1) {
      setSubjects(subjects.filter((s) => s.id !== id))
    }
  }

  const updateSubject = (id: string, field: keyof Subject, value: string | number) => {
    setSubjects(
      subjects.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    )
  }

  const reset = () => {
    setSubjects([
      { id: '1', name: '', credits: 3, grade: 'A' },
      { id: '2', name: '', credits: 3, grade: 'A' },
      { id: '3', name: '', credits: 3, grade: 'A' },
    ])
    setPreviousCGPA('')
    setPreviousCredits('')
  }

  // Calculate SGPA
  const calculateSGPA = () => {
    let totalCredits = 0
    let totalPoints = 0

    subjects.forEach((subject) => {
      const credits = Number(subject.credits) || 0
      const points = gradePoints[subject.grade] || 0
      totalCredits += credits
      totalPoints += credits * points
    })

    if (totalCredits === 0) return 0
    return totalPoints / totalCredits
  }

  // Calculate overall CGPA
  const calculateCGPA = () => {
    const currentSGPA = calculateSGPA()
    const currentCredits = subjects.reduce((sum, s) => sum + (Number(s.credits) || 0), 0)

    if (previousCGPA && previousCredits) {
      const prevCGPA = parseFloat(previousCGPA)
      const prevCredits = parseFloat(previousCredits)
      const totalCredits = prevCredits + currentCredits
      const totalPoints = prevCGPA * prevCredits + currentSGPA * currentCredits
      return totalPoints / totalCredits
    }

    return currentSGPA
  }

  const sgpa = calculateSGPA()
  const cgpa = calculateCGPA()
  const totalCredits = subjects.reduce((sum, s) => sum + (Number(s.credits) || 0), 0)

  return (
    <div className="min-h-screen bg-[var(--muted)]/20">
      <div className="container-wide py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/tools" className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] mb-2 inline-block">
            ← Back to Tools
          </Link>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
              <Calculator className="w-6 h-6" />
            </div>
            CGPA Calculator
          </h1>
          <p className="text-[var(--muted-foreground)] mt-2">
            Calculate your SGPA and CGPA easily
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Subjects Table */}
            <div className="bg-[var(--background)] rounded-2xl border border-[var(--border)] overflow-hidden">
              <div className="p-4 border-b border-[var(--border)] flex items-center justify-between bg-[var(--muted)]/30">
                <h2 className="font-semibold">Current Semester Subjects</h2>
                <button
                  onClick={addSubject}
                  className="flex items-center gap-2 px-3 py-1.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-lg text-sm font-medium hover:bg-purple-200 dark:hover:bg-purple-900/50 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Add Subject
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[var(--border)] bg-[var(--muted)]/30">
                      <th className="text-left p-4 text-sm font-medium text-[var(--muted-foreground)]">#</th>
                      <th className="text-left p-4 text-sm font-medium text-[var(--muted-foreground)]">Subject Name</th>
                      <th className="text-left p-4 text-sm font-medium text-[var(--muted-foreground)]">Credits</th>
                      <th className="text-left p-4 text-sm font-medium text-[var(--muted-foreground)]">Grade</th>
                      <th className="text-left p-4 text-sm font-medium text-[var(--muted-foreground)]">Points</th>
                      <th className="p-4"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {subjects.map((subject, index) => (
                      <tr key={subject.id} className="border-b border-[var(--border)] last:border-0">
                        <td className="p-4 text-sm text-[var(--muted-foreground)]">{index + 1}</td>
                        <td className="p-4">
                          <input
                            type="text"
                            value={subject.name}
                            onChange={(e) => updateSubject(subject.id, 'name', e.target.value)}
                            placeholder="Subject name"
                            className="w-full px-3 py-2 bg-[var(--muted)]/50 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                          />
                        </td>
                        <td className="p-4">
                          <input
                            type="number"
                            min="1"
                            max="10"
                            value={subject.credits}
                            onChange={(e) => updateSubject(subject.id, 'credits', parseInt(e.target.value) || 0)}
                            className="w-20 px-3 py-2 bg-[var(--muted)]/50 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                          />
                        </td>
                        <td className="p-4">
                          <select
                            value={subject.grade}
                            onChange={(e) => updateSubject(subject.id, 'grade', e.target.value)}
                            className="px-3 py-2 bg-[var(--muted)]/50 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                          >
                            {gradeOptions.map((grade) => (
                              <option key={grade} value={grade}>
                                {grade} ({gradePoints[grade]})
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="p-4 font-medium">
                          {((Number(subject.credits) || 0) * (gradePoints[subject.grade] || 0)).toFixed(0)}
                        </td>
                        <td className="p-4">
                          <button
                            onClick={() => removeSubject(subject.id)}
                            disabled={subjects.length <= 1}
                            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Previous CGPA (Optional) */}
            <div className="bg-[var(--background)] rounded-2xl border border-[var(--border)] p-6">
              <h2 className="font-semibold mb-4">Previous Semesters (Optional)</h2>
              <p className="text-sm text-[var(--muted-foreground)] mb-4">
                Enter your previous CGPA and total credits to calculate overall CGPA
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-[var(--muted-foreground)] mb-1 block">Previous CGPA</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="10"
                    value={previousCGPA}
                    onChange={(e) => setPreviousCGPA(e.target.value)}
                    placeholder="e.g. 8.5"
                    className="input"
                  />
                </div>
                <div>
                  <label className="text-sm text-[var(--muted-foreground)] mb-1 block">Total Credits Earned</label>
                  <input
                    type="number"
                    min="0"
                    value={previousCredits}
                    onChange={(e) => setPreviousCredits(e.target.value)}
                    placeholder="e.g. 60"
                    className="input"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-6">
            {/* SGPA Card */}
            <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-6 text-white">
              <h3 className="text-sm font-medium opacity-90 mb-2">Current Semester SGPA</h3>
              <div className="text-5xl font-bold mb-2">{sgpa.toFixed(2)}</div>
              <p className="text-sm opacity-80">{totalCredits} credits this semester</p>
            </div>

            {/* CGPA Card */}
            {previousCGPA && previousCredits && (
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white">
                <h3 className="text-sm font-medium opacity-90 mb-2">Overall CGPA</h3>
                <div className="text-5xl font-bold mb-2">{cgpa.toFixed(2)}</div>
                <p className="text-sm opacity-80">
                  {Number(previousCredits) + totalCredits} total credits
                </p>
              </div>
            )}

            {/* Grade Scale */}
            <div className="bg-[var(--background)] rounded-2xl border border-[var(--border)] p-6">
              <h3 className="font-semibold mb-4">Grade Scale</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {Object.entries(gradePoints).map(([grade, points]) => (
                  <div key={grade} className="flex items-center justify-between p-2 bg-[var(--muted)]/50 rounded-lg">
                    <span className="font-medium">{grade}</span>
                    <span className="text-[var(--muted-foreground)]">{points} points</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={reset}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border border-[var(--border)] rounded-xl font-medium hover:bg-[var(--muted)] transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
