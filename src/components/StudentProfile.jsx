export default function StudentProfile({ student, compact = false }) {
  if (!student) return null

  const details = [
    { label: 'Student ID', value: student.studentId, numeric: true },
    { label: 'MRU ID', value: student.mruId, numeric: true },
    { label: 'Department', value: student.department },
    { label: 'Section', value: student.section },
    { label: 'Semester', value: `Semester ${student.semester}` },
    { label: 'Academic Year', value: student.academicYear, numeric: true },
  ]

  return (
    <section
      aria-label="Student Profile"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 print-break-inside-avoid"
    >
      <div className="flex flex-col gap-5">
        {/* Identity row */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-blue-200 bg-blue-50 text-base font-semibold text-blue-700">
              {student.initials}
            </div>
            <div className="min-w-0">
              <h2 className="truncate text-lg font-semibold tracking-tight text-slate-900">
                {student.name}
              </h2>
              <p className="mt-0.5 text-sm text-slate-500">
                {student.department} · {student.section}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium tabular-nums text-slate-700">
              {student.studentId}
            </span>
            <span className="inline-flex items-center rounded-md border border-blue-100 bg-blue-50 px-2.5 py-1 text-xs font-medium tabular-nums text-blue-700">
              {student.mruId}
            </span>
          </div>
        </div>

        {/* Neat horizontal metadata grid */}
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-slate-100 pt-4 sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1.6fr_0.9fr_0.9fr_1fr]">
          {details.map((item) => (
            <div key={item.label} className="min-w-0">
              <dt className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                {item.label}
              </dt>
              <dd
                className={`mt-1 text-sm font-medium text-slate-900 ${
                  item.numeric ? 'tabular-nums' : ''
                }`}
              >
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
