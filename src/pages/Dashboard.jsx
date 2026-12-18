import { ArrowRight } from 'lucide-react'
import StudentSearch from '../components/StudentSearch'
import StudentProfile from '../components/StudentProfile'
import { getAttendanceTone } from '../utils/calculations'

export default function Dashboard({
  searchQuery,
  onSearchQueryChange,
  onSearch,
  onClearSearch,
  searchError,
  student,
  attendanceSummary,
  academicSummary,
  eventsCount,
  semester,
  onNavigate,
}) {
  const attendanceTone = getAttendanceTone(attendanceSummary?.percentage ?? 0)

  const summaryCards = [
    {
      label: 'Overall Attendance %',
      value: student ? `${attendanceSummary.percentage.toFixed(1)}%` : '—',
      subtext: student
        ? `${attendanceSummary.attended} of ${attendanceSummary.conducted} classes attended · Sem ${semester}`
        : 'Select a student to view',
      valueClass: student ? attendanceTone.textClass : 'text-slate-400',
      actionLabel: 'View attendance',
      target: 'attendance',
    },
    {
      label: 'Academic Performance %',
      value: student ? `${academicSummary.percentage.toFixed(1)}%` : '—',
      subtext: student
        ? `${academicSummary.obtained} / ${academicSummary.maxTotal} total marks · Sem ${semester}`
        : 'Select a student to view',
      valueClass: student ? 'text-slate-900' : 'text-slate-400',
      actionLabel: 'View results',
      target: 'examinations',
    },
    {
      label: 'Events Participated',
      value: student ? `${eventsCount}` : '—',
      subtext: student ? 'Co-curricular & technical events' : 'Select a student to view',
      valueClass: student ? 'text-slate-900' : 'text-slate-400',
      actionLabel: 'View events',
      target: 'events',
    },
  ]

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Prominent Search Section */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="mb-3">
          <h2 className="text-sm font-semibold text-slate-900">Find Student Record</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Enter a Student ID (e.g., <span className="font-medium tabular-nums text-slate-700">STU2026001</span>) or MRU ID (e.g., <span className="font-medium tabular-nums text-slate-700">MRU2026001</span>) to view academic performance.
          </p>
        </div>

        <StudentSearch
          value={searchQuery}
          onChange={onSearchQueryChange}
          onSearch={onSearch}
          onClear={onClearSearch}
          errorMessage={searchError}
          placeholder="Search using Student ID or MRU ID"
        />
      </section>

      {/* Only Three Summary Cards */}
      <section
        aria-label="Student Summary Metrics"
        className="grid grid-cols-1 gap-4 md:grid-cols-3"
      >
        {summaryCards.map((card) => (
          <div
            key={card.label}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
          >
            <div>
              <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
                {card.label}
              </div>
              <div
                className={`mt-2 text-3xl font-semibold tracking-tight tabular-nums ${card.valueClass}`}
              >
                {card.value}
              </div>
              <p className="mt-1.5 text-xs text-slate-500">{card.subtext}</p>
            </div>

            {student && (
              <button
                type="button"
                onClick={() => onNavigate(card.target)}
                className="mt-4 inline-flex w-fit items-center gap-1.5 text-xs font-medium text-blue-700 transition-colors hover:text-blue-800"
              >
                <span>{card.actionLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        ))}
      </section>

      {/* Simple Student Profile Summary */}
      {student ? (
        <StudentProfile student={student} compact />
      ) : (
        <section className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center">
          <p className="text-sm font-medium text-slate-700">No student selected</p>
          <p className="mt-1 text-xs text-slate-500">
            Search using a Student ID or MRU ID above, or open{' '}
            <button
              type="button"
              onClick={() => onNavigate('search')}
              className="font-medium text-blue-700 hover:underline"
            >
              Student Search
            </button>{' '}
            to browse sample records.
          </p>
        </section>
      )}
    </div>
  )
}
