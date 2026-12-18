import { Menu, UserCheck } from 'lucide-react'

const SECTION_TITLES = {
  dashboard: 'MRU – Student Performance Portal',
  search: 'Student Search',
  attendance: 'Attendance Overview',
  headcount: 'Campus Headcount',
  examinations: 'Examination Results',
  events: 'Events & Activities',
}

export default function Header({
  activeSection,
  selectedStudent,
  onOpenMenu,
  onEnterParentView,
}) {
  const title = SECTION_TITLES[activeSection] || 'MRU – Student Performance Portal'

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8 print:hidden">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMenu}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-4 w-4" />
        </button>
        <div className="min-w-0">
          <h1 className="truncate text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
            {title}
          </h1>
          {selectedStudent && activeSection !== 'dashboard' && activeSection !== 'headcount' && (
            <p className="truncate text-xs text-slate-500">
              {selectedStudent.name} ·{' '}
              <span className="tabular-nums">{selectedStudent.studentId}</span> ·{' '}
              <span className="tabular-nums">{selectedStudent.mruId}</span>
            </p>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        {selectedStudent && (
          <button
            type="button"
            onClick={onEnterParentView}
            className="inline-flex items-center gap-2 rounded-lg border border-blue-600 bg-blue-600 px-3.5 py-2 text-xs font-medium text-white shadow-xs transition-colors hover:bg-blue-700 sm:text-sm"
          >
            <UserCheck className="h-4 w-4" />
            <span>Parent View</span>
          </button>
        )}
      </div>
    </header>
  )
}
