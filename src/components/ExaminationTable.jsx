import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'
import {
  calculateOverallAcademicPerformance,
  calculateSubjectExamTotal,
} from '../utils/calculations'

function ExamTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null
  const data = payload[0].payload
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-sm">
      <div className="font-semibold text-slate-900">{data.subject}</div>
      <div className="mt-1 text-slate-600 tabular-nums">
        Total Score: {data.obtained} / {data.maxTotal} ({data.percentage.toFixed(1)}%)
      </div>
    </div>
  )
}

function ScoreCell({ value, max }) {
  if (value === null || value === undefined || !max) {
    return <span className="text-slate-300">—</span>
  }
  return (
    <span className="tabular-nums text-slate-800">
      {value}
      <span className="text-xs text-slate-400"> / {max}</span>
    </span>
  )
}

export default function ExaminationTable({
  rows = [],
  semester,
  availableSemesters = [],
  onSemesterChange,
  showChart = true,
  printMode = false,
}) {
  const overall = calculateOverallAcademicPerformance(rows)

  const chartData = rows.map((row) => {
    const totals = calculateSubjectExamTotal(row)
    return {
      subject: row.subject,
      shortName: row.subject === 'Digital Electronics' ? 'Digital Elec.' : row.subject === 'Programming in C' ? 'Prog. in C' : row.subject === 'Data Structures' ? 'Data Struct.' : row.subject,
      obtained: totals.obtained,
      maxTotal: totals.maxTotal,
      percentage: totals.percentage,
    }
  })

  return (
    <div className="space-y-5">
      {/* Main marks table */}
      <section className="rounded-xl border border-slate-200 bg-white shadow-xs print-break-inside-avoid">
        <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Examination Results {semester ? `– Semester ${semester}` : ''}
            </h2>
            {!printMode && (
              <p className="mt-0.5 text-xs text-slate-500">
                Maximum marks shown alongside each assessment component (Total: 100 per subject)
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Overall academic percentage displayed separately */}
            <div className="flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50/70 px-3 py-1.5">
              <span className="text-xs font-medium text-blue-700">Overall Academic %</span>
              <span className="text-sm font-semibold tabular-nums text-blue-900">
                {overall.percentage.toFixed(1)}%
              </span>
              <span className="text-[11px] tabular-nums text-blue-600">
                ({overall.obtained}/{overall.maxTotal})
              </span>
            </div>

            {!printMode && availableSemesters.length > 1 && onSemesterChange && (
              <label className="flex items-center gap-2 text-xs font-medium text-slate-600 print:hidden">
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
            )}
          </div>
        </div>

        <div className="table-scroll overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-5 py-3 sm:px-6">Subject</th>
                <th className="px-3.5 py-3 text-right">Minor 1</th>
                <th className="px-3.5 py-3 text-right">Minor 2</th>
                <th className="px-3.5 py-3 text-right">Lab Internal</th>
                <th className="px-3.5 py-3 text-right">Lab External</th>
                <th className="px-3.5 py-3 text-right">Semester Examination</th>
                <th className="px-5 py-3 text-right sm:px-6">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row) => {
                const total = calculateSubjectExamTotal(row)
                return (
                  <tr key={row.subjectCode} className="hover:bg-slate-50/60">
                    <td className="px-5 py-3.5 font-medium text-slate-900 sm:px-6">
                      {row.subject}
                    </td>
                    <td className="px-3.5 py-3.5 text-right">
                      <ScoreCell value={row.minor1} max={row.maxMarks.minor1} />
                    </td>
                    <td className="px-3.5 py-3.5 text-right">
                      <ScoreCell value={row.minor2} max={row.maxMarks.minor2} />
                    </td>
                    <td className="px-3.5 py-3.5 text-right">
                      <ScoreCell value={row.labInternal} max={row.maxMarks.labInternal} />
                    </td>
                    <td className="px-3.5 py-3.5 text-right">
                      <ScoreCell value={row.labExternal} max={row.maxMarks.labExternal} />
                    </td>
                    <td className="px-3.5 py-3.5 text-right">
                      <ScoreCell value={row.semesterExam} max={row.maxMarks.semesterExam} />
                    </td>
                    <td className="px-5 py-3.5 text-right font-semibold tabular-nums text-slate-900 sm:px-6">
                      {total.obtained}
                      <span className="text-xs font-normal text-slate-400"> / {total.maxTotal}</span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Simple subject score comparison chart */}
      {showChart && !printMode && (
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Subject-wise Total Score Comparison (Out of 100)
            </h3>
            <span className="text-xs text-slate-400">Semester {semester}</span>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 6, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis
                  dataKey="shortName"
                  tick={{ fill: '#475569', fontSize: 12 }}
                  axisLine={{ stroke: '#e2e8f0' }}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fill: '#64748b', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<ExamTooltip />} cursor={{ fill: '#f1f5f9' }} />
                <Bar dataKey="obtained" fill="#1d4ed8" radius={[4, 4, 0, 0]} maxBarSize={44} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      )}
    </div>
  )
}
