import { filterResources, getFilterOptions, Resource } from '@/lib/google-sheets'
import { ResourceCard } from '@/components/resource-card'
import { SearchInput } from '@/components/search-input'
import { FilterSidebar } from '@/components/filter-sidebar'
import { SortSelect } from '@/components/sort-select'
import { FileQuestion, SlidersHorizontal } from 'lucide-react'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Browse Resources | Campus Vault',
  description: 'Browse and search through thousands of question papers and study notes.',
}

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function BrowsePage({ searchParams }: Props) {
  const params = await searchParams
  
  const search = params.search as string
  const branch = params.branch as string
  const semester = params.semester as string
  const university = params.university as string
  const type = params.type as string
  const sort = params.sort as string || 'recent'

  const [resources, filterOptions] = await Promise.all([
    filterResources({ search, branch, semester, university, type }),
    getFilterOptions(),
  ])

  // Sort
  let sortedResources = [...resources]
  if (sort === 'recent') {
    sortedResources.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
  }
  // Popular sort would need download tracking - for now, keep recent order

  const showEmpty = sortedResources.length === 0

  return (
    <div className="min-h-screen">
      <div className="container-wide py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Browse Resources</h1>
          <p className="text-[var(--muted-foreground)]">
            Find question papers, notes, and study materials
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 flex-shrink-0">
            <FilterSidebar 
              universities={filterOptions.universities}
              branches={filterOptions.branches}
              semesters={filterOptions.semesters}
              types={filterOptions.types}
              currentUniversity={university}
              currentBranch={branch}
              currentSemester={semester}
              currentType={type}
              currentSort={sort}
            />
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Search Bar */}
            <div className="mb-6">
              <SearchInput />
            </div>

            {/* Results Count & Sort */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-[var(--muted-foreground)]">
                {sortedResources.length} {sortedResources.length === 1 ? 'resource' : 'resources'} found
              </p>
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[var(--muted-foreground)]" />
                <SortSelect currentSort={sort} />
              </div>
            </div>

            {/* Grid */}
            {!showEmpty ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {sortedResources.map((res: Resource) => (
                  <ResourceCard key={res.id} resource={res} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-[var(--border)] rounded-2xl bg-[var(--muted)]/30">
                <div className="p-4 bg-[var(--background)] rounded-full shadow-sm mb-4">
                  <FileQuestion className="w-8 h-8 text-[var(--muted-foreground)]" />
                </div>
                <h3 className="text-lg font-medium">No resources found</h3>
                <p className="text-[var(--muted-foreground)] text-sm mt-1 max-w-xs mx-auto">
                  {search
                    ? `No results for "${search}"`
                    : "Try adjusting your filters or be the first to contribute!"}
                </p>
                <div className="flex gap-3 mt-6">
                  <Link href="/browse" className="px-4 py-2 border border-[var(--border)] rounded-lg text-sm font-medium hover:bg-[var(--muted)] transition-colors">
                    Clear Filters
                  </Link>
                  <a href="https://docs.google.com/forms/d/e/1FAIpQLSeA9uGsUaxKsVxhUsA6_sk0DyxIXSd7pLBmaaYxSKmKKXbLvw/viewform" target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white rounded-lg text-sm font-medium">
                    Upload Resource
                  </a>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
