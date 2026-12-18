import { useState } from 'react'
import { CalendarDays, ChevronDown, ChevronUp, ClipboardList } from 'lucide-react'
import { formatShortDate, getAttendanceTone } from '../utils/calculations'

export default function SubjectAttendance({
  subjects,
  timetable,
  periodRecords = [],
  showSimulatedTools = true,
  printMode = false,
}) {
  const [activeTab, setActiveTab] = useState(null) // 'timetable' | 'records' | null

  const toggleTab = (tab) => {
    setActiveTab((prev) => (prev === tab ? null : tab))
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white shadow-xs print-break-inside-avoid">
      <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Subject-wise Attendance</h2>
          {!printMode && (
            <p className="mt-0.5 text-xs text-slate-500">
              Calculated dynamically from simulated period-wise class records
            </p>
          )}
        </div>

        {showSimulatedTools && !printMode && (
          <div className="flex flex-wrap items-center gap-2 print:hidden">
            <button
              type="button"
              onClick={() => toggleTab('timetable')}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                activeTab === 'timetable'
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <CalendarDays className="h-3.5 w-3.5" />
              <span>Sample Timetable</span>
              {activeTab === 'timetable' ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={() => toggleTab('records')}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                activeTab === 'records'
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <ClipboardList className="h-3.5 w-3.5" />
              <span>Simulated Logs</span>
              {activeTab === 'records' ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        )}
      </div>

      {/* Main Subject-wise Table */}
      <div className="table-scroll overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <th className="px-5 py-3 sm:px-6">Subject Name</th>
              <th className="px-4 py-3 text-right">Classes Conducted</th>
              <th className="px-4 py-3 text-right">Classes Attended</th>
              <th className="px-4 py-3 text-right">Classes Absent</th>
              <th className="w-56 px-5 py-3 sm:px-6">Attendance Percentage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {subjects.map((row) => {
              const tone = getAttendanceTone(row.percentage)
              return (
                <tr key={row.subjectCode} className="hover:bg-slate-50/60">
                  <td className="px-5 py-3.5 sm:px-6">
                    <div className="font-medium text-slate-900">{row.subjectName}</div>
                    {!printMode && row.faculty && (
                      <div className="text-xs text-slate-400">{row.faculty}</div>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-right tabular-nums text-slate-700">
                    {row.conducted}
                  </td>
                  <td className="px-4 py-3.5 text-right tabular-nums text-slate-700">
                    {row.attended}
                  </td>
                  <td className="px-4 py-3.5 text-right tabular-nums text-slate-700">
                    {row.absent}
                  </td>
                  <td className="px-5 py-3.5 sm:px-6">
                    <div className="flex items-center gap-3">
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full ${tone.barClass}`}
                          style={{ width: `${Math.min(100, Math.max(0, row.percentage))}%` }}
                        />
                      </div>
                      <span className={`w-12 text-right text-xs font-semibold tabular-nums ${tone.textClass}`}>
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

      {/* Expandable Sample Weekly Timetable (Simulated) */}
      {showSimulatedTools && !printMode && activeTab === 'timetable' && timetable && (
        <div className="border-t border-slate-200 bg-slate-50/50 px-5 py-4 sm:px-6 print:hidden">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Sample Weekly Timetable
              </h3>
              <p className="text-xs text-slate-500">
                Simulated schedule used to derive period-wise attendance counts
              </p>
            </div>
            <span className="rounded border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600">
              Simulated Records
            </span>
          </div>
          <div className="table-scroll overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                  <th className="px-3.5 py-2.5 font-semibold">Day</th>
                  {timetable.timeSlots.map((slot) => (
                    <th key={slot.period} className="px-3.5 py-2.5 font-semibold">
                      <div>Period {slot.period}</div>
                      <div className="font-normal text-slate-400 tabular-nums">{slot.time}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {timetable.schedule.map((dayRow) => (
                  <tr key={dayRow.day}>
                    <td className="px-3.5 py-2.5 font-medium text-slate-800">{dayRow.day}</td>
                    {dayRow.slots.map((slot) => {
                      const subj = timetable.subjects.find((s) => s.code === slot.subjectCode)
                      return (
                        <td key={slot.period} className="px-3.5 py-2.5">
                          <div className="font-medium text-slate-900">
                            {subj ? subj.name : slot.subjectCode}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {slot.type} · {slot.room}
                          </div>
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Expandable Simulated Period-wise Records */}
      {showSimulatedTools && !printMode && activeTab === 'records' && (
        <div className="border-t border-slate-200 bg-slate-50/50 px-5 py-4 sm:px-6 print:hidden">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Recent Period-wise Attendance Records
              </h3>
              <p className="text-xs text-slate-500">
                Showing the latest {periodRecords.length} simulated class entries matching the active filters
              </p>
            </div>
            <span className="rounded border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600">
              Simulated Records
            </span>
          </div>
          <div className="table-scroll max-h-72 overflow-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full min-w-[600px] border-collapse text-left text-xs">
              <thead className="sticky top-0 border-b border-slate-200 bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-3.5 py-2.5 font-semibold">Date</th>
                  <th className="px-3.5 py-2.5 font-semibold">Day</th>
                  <th className="px-3.5 py-2.5 font-semibold">Period</th>
                  <th className="px-3.5 py-2.5 font-semibold">Subject</th>
                  <th className="px-3.5 py-2.5 font-semibold">Type</th>
                  <th className="px-3.5 py-2.5 font-semibold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {periodRecords.map((rec) => (
                  <tr key={rec.id}>
                    <td className="px-3.5 py-2 tabular-nums text-slate-700">
                      {formatShortDate(rec.date)}
                    </td>
                    <td className="px-3.5 py-2 text-slate-600">{rec.day}</td>
                    <td className="px-3.5 py-2 tabular-nums text-slate-600">
                      P{rec.period} ({rec.time})
                    </td>
                    <td className="px-3.5 py-2 font-medium text-slate-900">{rec.subjectName}</td>
                    <td className="px-3.5 py-2 text-slate-500">{rec.sessionType}</td>
                    <td className="px-3.5 py-2 text-right">
                      <span
                        className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                          rec.status === 'Present'
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                            : 'border-rose-200 bg-rose-50 text-rose-700'
                        }`}
                      >
                        {rec.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  )
}
