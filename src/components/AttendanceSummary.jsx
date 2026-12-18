import { useEffect, useState } from 'react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts'
import { formatShortDate, getAttendanceTone } from '../utils/calculations'

function MonthlyTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null
  const data = payload[0].payload
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-sm">
      <div className="font-semibold text-slate-900">{data.month}</div>
      <div className="mt-1 space-y-0.5 text-slate-600 tabular-nums">
        <div>Monthly Average: {data.percentage.toFixed(1)}%</div>
        <div>
          Attended: {data.attended} / {data.conducted} classes
        </div>
        <div>Absent: {data.absent}</div>
      </div>
    </div>
  )
}

function DayStatusBadge({ status }) {
  if (status === 'Present') {
    return (
      <span className="inline-flex min-w-[74px] justify-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
        Present
      </span>
    )
  }
  if (status === 'Partial') {
    return (
      <span className="inline-flex min-w-[74px] justify-center rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700">
        Partial
      </span>
    )
  }
  return (
    <span className="inline-flex min-w-[74px] justify-center rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs font-medium text-rose-700">
      Absent
    </span>
  )
}

const DAY_FILTERS = ['All', 'Present', 'Partial', 'Absent']

export default function AttendanceSummary({
  summary,
  averages,
  monthlyTrend,
  weeklyRows,
  dayRows,
  semester,
  availableSemesters,
  month,
  availableMonths,
  onSemesterChange,
  onMonthChange,
}) {
  const [dayFilter, setDayFilter] = useState('All')

  // Reset day status filter when semester or month changes
  useEffect(() => {
    setDayFilter('All')
  }, [semester, month])

  const monthlyTone = getAttendanceTone(averages.monthlyAverage)
  const weeklyTone = getAttendanceTone(averages.weeklyAverage)

  const filteredDays =
    dayFilter === 'All' ? dayRows : dayRows.filter((row) => row.dayStatus === dayFilter)

  const handleBarClick = (entry) => {
    if (!entry || !entry.month) return
    onMonthChange(month === entry.month ? 'All' : entry.month)
  }

  return (
    <div className="space-y-6">
      {/* 1. Overview & Filters + Monthly Average Chart */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-col gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Attendance Overview</h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Monthly average, weekly average, and day-wise Present / Absent record · Simulated data
            </p>
          </div>

          <label className="flex items-center gap-2 text-xs font-medium text-slate-600">
            <span>Semester</span>
            <select
              value={semester}
              onChange={(e) => onSemesterChange(Number(e.target.value))}
              className="h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
            >
              {availableSemesters.map((sem) => (
                <option key={sem} value={sem}>
                  Semester {sem}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Clean Month Selector Pills */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 py-3.5">
          <span className="mr-1 text-xs font-medium text-slate-500">Month:</span>
          {['All', ...availableMonths].map((m) => {
            const isActive = month === m
            return (
              <button
                key={m}
                type="button"
                onClick={() => onMonthChange(m)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  isActive
                    ? 'border-[#0f1e36] bg-[#0f1e36] text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {m === 'All' ? 'All Months' : m}
              </button>
            )
          })}
        </div>

        {/* Neat 3-metric Summary Strip */}
        <div className="grid grid-cols-1 gap-5 py-5 sm:grid-cols-3">
          <div className="sm:border-r sm:border-slate-100 sm:pr-5">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Monthly Average
            </div>
            <div
              className={`mt-1.5 text-3xl font-semibold tracking-tight tabular-nums ${monthlyTone.textClass}`}
            >
              {averages.monthlyAverage.toFixed(1)}%
            </div>
            <p className="mt-1 text-xs text-slate-500 tabular-nums">
              {month === 'All'
                ? `Across ${averages.monthsCount} months · ${summary.attended}/${summary.conducted} classes`
                : `${month} · ${summary.attended}/${summary.conducted} classes`}
            </p>
          </div>

          <div className="sm:border-r sm:border-slate-100 sm:px-5">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Weekly Average
            </div>
            <div
              className={`mt-1.5 text-3xl font-semibold tracking-tight tabular-nums ${weeklyTone.textClass}`}
            >
              {averages.weeklyAverage.toFixed(1)}%
            </div>
            <p className="mt-1 text-xs text-slate-500 tabular-nums">
              Average across {averages.weeksCount} {averages.weeksCount === 1 ? 'week' : 'weeks'}
              {month !== 'All' ? ` in ${month}` : ''}
            </p>
          </div>

          <div className="sm:pl-5">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Day-wise Status
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-medium tabular-nums">
              <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-emerald-700">
                {averages.dayCounts.present} Present
              </span>
              <span className="rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 text-amber-700">
                {averages.dayCounts.partial} Partial
              </span>
              <span className="rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1 text-rose-700">
                {averages.dayCounts.absent} Absent
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-500 tabular-nums">
              {averages.dayCounts.total} total working days recorded
            </p>
          </div>
        </div>

        {/* Clean Monthly Average Bar Chart */}
        <div className="border-t border-slate-100 pt-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Monthly Average Attendance (Semester {semester})
            </h3>
            <span className="text-xs text-slate-400">
              Click any bar to filter weekly & day-wise view
            </span>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyTrend} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis
                  dataKey="month"
                  tick={{ fill: '#475569', fontSize: 12 }}
                  axisLine={{ stroke: '#e2e8f0' }}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tickFormatter={(v) => `${v}%`}
                  tick={{ fill: '#64748b', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<MonthlyTooltip />} cursor={{ fill: '#f1f5f9' }} />
                <Bar
                  dataKey="percentage"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={48}
                  className="cursor-pointer"
                  onClick={handleBarClick}
                >
                  {monthlyTrend.map((entry) => {
                    const isHighlighted = month === 'All' || month === entry.month
                    const fill =
                      entry.percentage < 75
                        ? isHighlighted
                          ? '#e11d48'
                          : '#fda4af'
                        : isHighlighted
                          ? '#2563eb'
                          : '#cbd5e1'
                    return <Cell key={entry.month} fill={fill} />
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* 2. Weekly Average Attendance */}
      <section className="rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-4 sm:px-6">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Weekly Average Attendance</h2>
            <p className="mt-0.5 text-xs text-slate-500">
              {month === 'All'
                ? `Showing all ${weeklyRows.length} weeks for Semester ${semester}`
                : `Showing weekly breakdown for ${month}`}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700">
            Weekly Avg:{' '}
            <span className={`font-semibold tabular-nums ${weeklyTone.textClass}`}>
              {averages.weeklyAverage.toFixed(1)}%
            </span>
          </div>
        </div>

        <div className="table-scroll overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-5 py-3 sm:px-6">Week</th>
                <th className="px-4 py-3">Date Range</th>
                <th className="px-4 py-3 text-right">Conducted</th>
                <th className="px-4 py-3 text-right">Attended</th>
                <th className="px-4 py-3 text-right">Absent</th>
                <th className="w-56 px-5 py-3 sm:px-6">Weekly %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {weeklyRows.map((row) => {
                const tone = getAttendanceTone(row.percentage)
                return (
                  <tr key={row.key} className="hover:bg-slate-50/60">
                    <td className="px-5 py-3 font-medium text-slate-900 sm:px-6">{row.label}</td>
                    <td className="px-4 py-3 text-slate-600 tabular-nums">{row.dateRange}</td>
                    <td className="px-4 py-3 text-right text-slate-700 tabular-nums">
                      {row.conducted}
                    </td>
                    <td className="px-4 py-3 text-right text-slate-700 tabular-nums">
                      {row.attended}
                    </td>
                    <td className="px-4 py-3 text-right text-slate-700 tabular-nums">
                      {row.absent}
                    </td>
                    <td className="px-5 py-3 sm:px-6">
                      <div className="flex items-center gap-3">
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full ${tone.barClass}`}
                            style={{ width: `${Math.min(100, Math.max(0, row.percentage))}%` }}
                          />
                        </div>
                        <span
                          className={`w-12 text-right text-xs font-semibold tabular-nums ${tone.textClass}`}
                        >
                          {row.percentage.toFixed(1)}%
                        </span>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Day-wise Present / Absent */}
      <section className="rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Day-wise Attendance (Present / Absent)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Hover over any period badge (P1–P5) to inspect subject and time · Simulated records
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {DAY_FILTERS.map((status) => {
              const isActive = dayFilter === status
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setDayFilter(status)}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                    isActive
                      ? 'border-blue-600 bg-blue-50 text-blue-700'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {status}
                </button>
              )
            })}
          </div>
        </div>

        {/* Minimal legend */}
        <div className="flex flex-wrap items-center gap-4 border-b border-slate-100 bg-slate-50/40 px-5 py-2 text-[11px] text-slate-500 sm:px-6">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm bg-emerald-500" />
            P = Present
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm bg-rose-500" />
            A = Absent
          </span>
          <span className="ml-auto tabular-nums">
            Showing {filteredDays.length} {filteredDays.length === 1 ? 'day' : 'days'}
          </span>
        </div>

        {filteredDays.length === 0 ? (
          <div className="px-6 py-10 text-center text-sm text-slate-500">
            No {dayFilter.toLowerCase()} days found for the selected month.
          </div>
        ) : (
          <div className="table-scroll max-h-[520px] overflow-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead className="sticky top-0 z-10 border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 sm:px-6">Date</th>
                  <th className="px-4 py-3">Day</th>
                  <th className="px-4 py-3">Periods (P1 – P5)</th>
                  <th className="px-4 py-3 text-right">Attended</th>
                  <th className="px-5 py-3 text-right sm:px-6">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredDays.map((dayRow) => (
                  <tr key={dayRow.date} className="hover:bg-slate-50/60">
                    <td className="px-5 py-3 font-medium tabular-nums text-slate-900 sm:px-6">
                      {formatShortDate(dayRow.date)}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{dayRow.day}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {dayRow.periods.map((p) => {
                          const isPresent = p.status === 'Present'
                          return (
                            <span
                              key={p.id}
                              title={`Period ${p.period} (${p.time}) · ${p.subjectName} — ${p.status}`}
                              className={`inline-flex h-7 w-7 cursor-default items-center justify-center rounded-md border text-[11px] font-semibold ${
                                isPresent
                                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                                  : 'border-rose-200 bg-rose-50 text-rose-700'
                              }`}
                            >
                              {isPresent ? 'P' : 'A'}
                            </span>
                          )
                        })}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right text-slate-700 tabular-nums">
                      {dayRow.attended} / {dayRow.conducted}
                    </td>
                    <td className="px-5 py-3 text-right sm:px-6">
                      <DayStatusBadge status={dayRow.dayStatus} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}
