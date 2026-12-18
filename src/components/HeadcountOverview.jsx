import { useMemo, useState } from 'react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  Cell,
} from 'recharts'
import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react'
import { formatShortDate, getAttendanceTone } from '../utils/calculations'

function DeltaBadge({ delta, isFirstDay }) {
  if (isFirstDay || delta === 0) {
    return (
      <span className="inline-flex items-center gap-0.5 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-600 tabular-nums">
        <Minus className="h-3 w-3" />
        <span>0 vs prev day</span>
      </span>
    )
  }

  const isUp = delta > 0
  return (
    <span
      className={`inline-flex items-center gap-0.5 rounded-md border px-2 py-0.5 text-xs font-semibold tabular-nums ${
        isUp
          ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
          : 'border-rose-200 bg-rose-50 text-rose-700'
      }`}
    >
      {isUp ? (
        <ArrowUpRight className="h-3.5 w-3.5" />
      ) : (
        <ArrowDownRight className="h-3.5 w-3.5" />
      )}
      <span>
        {isUp ? `+${delta}` : delta} vs prev day
      </span>
    </span>
  )
}

function StockTrendTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null
  const data = payload[0].payload
  const isUp = data.delta > 0
  const isDown = data.delta < 0

  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-sm">
      <div className="font-semibold text-slate-900">{formatShortDate(data.date)}</div>
      <div className="mt-1 space-y-0.5 text-slate-600 tabular-nums">
        <div>
          Present:{' '}
          <span className="font-semibold text-slate-900">
            {data.totalPresent} / {data.totalStrength}
          </span>{' '}
          ({data.percentage.toFixed(1)}%)
        </div>
        <div>Absent: {data.totalAbsent}</div>
        {!data.isFirstDay && (
          <div className={isUp ? 'font-medium text-emerald-700' : isDown ? 'font-medium text-rose-700' : 'text-slate-500'}>
            Change: {isUp ? `+${data.delta}` : data.delta} students
          </div>
        )}
      </div>
    </div>
  )
}

function SectionTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null
  const data = payload[0].payload
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-sm">
      <div className="font-semibold text-slate-900">{data.sectionName}</div>
      <div className="text-[11px] text-slate-400">{data.department}</div>
      <div className="mt-1 space-y-0.5 text-slate-600 tabular-nums">
        <div>
          Present: <span className="font-semibold text-slate-900">{data.present} / {data.capacity}</span> ({data.percentage.toFixed(1)}%)
        </div>
        <div>Absent: {data.absent}</div>
      </div>
    </div>
  )
}

export default function HeadcountOverview({
  trend,
  selectedRecord,
  availableDates,
  onSelectDate,
}) {
  const [sortMode, setSortMode] = useState('high') // 'high' | 'low' | 'name'

  const sectionsByHigh = useMemo(() => {
    if (!selectedRecord) return []
    return [...selectedRecord.sections].sort((a, b) => b.present - a.present)
  }, [selectedRecord])

  const highestSection = sectionsByHigh[0] || null
  const lowestSection = sectionsByHigh[sectionsByHigh.length - 1] || null

  const tableRows = useMemo(() => {
    if (!selectedRecord) return []
    const copy = [...selectedRecord.sections]
    if (sortMode === 'high') {
      return copy.sort((a, b) => b.present - a.present)
    }
    if (sortMode === 'low') {
      return copy.sort((a, b) => a.present - b.present)
    }
    return copy
  }, [selectedRecord, sortMode])

  if (!selectedRecord) return null

  const overallTone = getAttendanceTone(selectedRecord.percentage)
  const isTrendUp = selectedRecord.delta > 0
  const isTrendDown = selectedRecord.delta < 0

  const renderTrendDot = (props) => {
    const { cx, cy, payload } = props
    if (cx === undefined || cy === undefined || !payload) return null
    const isSelected = payload.date === selectedRecord.date
    const fill =
      payload.isFirstDay || payload.delta === 0
        ? '#2563eb'
        : payload.delta > 0
          ? '#059669'
          : '#e11d48'

    return (
      <circle
        key={payload.date}
        cx={cx}
        cy={cy}
        r={isSelected ? 6 : 3.5}
        fill={fill}
        stroke="#ffffff"
        strokeWidth={isSelected ? 2.5 : 1.5}
        className="cursor-pointer"
      />
    )
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* 1. Header, Date Filter & Overall Headcount Strip */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-col gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Daily Campus Headcount</h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Combined present & absent count across all {selectedRecord.sections.length} sections ({selectedRecord.totalStrength} total students) · Simulated data
            </p>
          </div>

          <label className="flex items-center gap-2 text-xs font-medium text-slate-600">
            <span>Date</span>
            <select
              value={selectedRecord.date}
              onChange={(e) => onSelectDate(e.target.value)}
              className="h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
            >
              {availableDates.map((d) => (
                <option key={d} value={d}>
                  {formatShortDate(d)}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* 3 Clean Summary Figures */}
        <div className="grid grid-cols-1 gap-5 py-5 sm:grid-cols-3">
          <div className="sm:border-r sm:border-slate-100 sm:pr-5">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Total Present
            </div>
            <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
              <span className={`text-3xl font-semibold tracking-tight tabular-nums ${overallTone.textClass}`}>
                {selectedRecord.totalPresent}
              </span>
              <span className="text-sm font-medium text-slate-400 tabular-nums">
                / {selectedRecord.totalStrength} ({selectedRecord.percentage.toFixed(1)}%)
              </span>
            </div>
            <div className="mt-2">
              <DeltaBadge delta={selectedRecord.delta} isFirstDay={selectedRecord.isFirstDay} />
            </div>
          </div>

          <div className="sm:border-r sm:border-slate-100 sm:px-5">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Total Absent
            </div>
            <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
              <span className="text-3xl font-semibold tracking-tight tabular-nums text-slate-900">
                {selectedRecord.totalAbsent}
              </span>
              <span className="text-sm font-medium text-slate-400 tabular-nums">
                ({(100 - selectedRecord.percentage).toFixed(1)}%)
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              Across all {selectedRecord.sections.length} sections on {formatShortDate(selectedRecord.date)}
            </p>
          </div>

          <div className="sm:pl-5">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Section Strength Range
            </div>
            <div className="mt-2 space-y-1.5 text-xs tabular-nums">
              {highestSection && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">Highest</span>
                  <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-medium text-emerald-700">
                    {highestSection.sectionName} · {highestSection.present}/{highestSection.capacity}
                  </span>
                </div>
              )}
              {lowestSection && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">Lowest</span>
                  <span className="rounded-md border border-rose-200 bg-rose-50 px-2 py-0.5 font-medium text-rose-700">
                    {lowestSection.sectionName} · {lowestSection.present}/{lowestSection.capacity}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 2. Stock-Rate-Style Daily Headcount Trend Graph */}
        <div className="border-t border-slate-100 pt-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Total Present Trend (Out of 800)
              </h3>
              <p className="mt-0.5 text-xs text-slate-400">
                Daily rises and drops shown like market rates · Click any point to inspect that day
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-600" />
                Up
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2 w-2 rounded-full bg-rose-600" />
                Down
              </span>
              {!selectedRecord.isFirstDay && (
                <span
                  className={`font-semibold tabular-nums ${
                    isTrendUp ? 'text-emerald-700' : isTrendDown ? 'text-rose-700' : 'text-slate-600'
                  }`}
                >
                  {formatShortDate(selectedRecord.date)}: {selectedRecord.totalPresent}/800
                </span>
              )}
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={trend}
                margin={{ top: 10, right: 12, left: -12, bottom: 0 }}
                onClick={(state) => {
                  if (state && state.activePayload && state.activePayload[0]) {
                    onSelectDate(state.activePayload[0].payload.date)
                  }
                }}
              >
                <defs>
                  <linearGradient id="headcountFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.16} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis
                  dataKey="shortDate"
                  tick={{ fill: '#475569', fontSize: 11 }}
                  axisLine={{ stroke: '#e2e8f0' }}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 800]}
                  ticks={[0, 200, 400, 600, 800]}
                  tick={{ fill: '#64748b', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <ReferenceLine
                  y={400}
                  stroke="#94a3b8"
                  strokeDasharray="4 4"
                  label={{ value: '50% (400)', position: 'insideTopRight', fill: '#94a3b8', fontSize: 10 }}
                />
                <Tooltip content={<StockTrendTooltip />} />
                <Area
                  type="linear"
                  dataKey="totalPresent"
                  stroke="#1d4ed8"
                  strokeWidth={2.25}
                  fill="url(#headcountFill)"
                  dot={renderTrendDot}
                  activeDot={{ r: 6, stroke: '#1d4ed8', strokeWidth: 2, fill: '#ffffff' }}
                  className="cursor-pointer"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* 3. Section-wise Strength Comparison Chart */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Section-wise Student Strength
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Ordered from highest to lowest turnout on {formatShortDate(selectedRecord.date)} (Capacity: 80 per section)
            </p>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-sm bg-blue-700" />
              Highest
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-sm bg-blue-400" />
              Average
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-sm bg-rose-500" />
              Lowest
            </span>
          </div>
        </div>

        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={sectionsByHigh}
              margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis
                dataKey="sectionName"
                tick={{ fill: '#475569', fontSize: 11 }}
                axisLine={{ stroke: '#e2e8f0' }}
                tickLine={false}
              />
              <YAxis
                domain={[0, 80]}
                ticks={[0, 20, 40, 60, 80]}
                tick={{ fill: '#64748b', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<SectionTooltip />} cursor={{ fill: '#f1f5f9' }} />
              <Bar dataKey="present" radius={[4, 4, 0, 0]} maxBarSize={42}>
                {sectionsByHigh.map((entry, idx) => {
                  const fill =
                    idx < 2
                      ? '#1d4ed8'
                      : idx >= sectionsByHigh.length - 2
                        ? '#e11d48'
                        : '#60a5fa'
                  return <Cell key={entry.sectionId} fill={fill} />
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* 4. Section-wise Present & Absent Table */}
      <section className="rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Section-wise Present & Absent
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Detailed breakdown for {formatShortDate(selectedRecord.date)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'high', label: 'High → Low' },
              { id: 'low', label: 'Low → High' },
              { id: 'name', label: 'Section Order' },
            ].map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setSortMode(option.id)}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                  sortMode === option.id
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="table-scroll overflow-x-auto">
          <table className="w-full min-w-[660px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-5 py-3 sm:px-6">Section</th>
                <th className="px-4 py-3 text-right">Total Strength</th>
                <th className="px-4 py-3 text-right">Present</th>
                <th className="px-4 py-3 text-right">Absent</th>
                <th className="w-56 px-5 py-3 sm:px-6">Strength %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {tableRows.map((row) => {
                const tone = getAttendanceTone(row.percentage)
                return (
                  <tr key={row.sectionId} className="hover:bg-slate-50/60">
                    <td className="px-5 py-3 sm:px-6">
                      <div className="font-medium text-slate-900">{row.sectionName}</div>
                      <div className="text-xs text-slate-400">{row.department}</div>
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-slate-700">
                      {row.capacity}
                    </td>
                    <td className="px-4 py-3 text-right font-medium tabular-nums text-emerald-700">
                      {row.present}
                    </td>
                    <td className="px-4 py-3 text-right font-medium tabular-nums text-rose-700">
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
            <tfoot>
              <tr className="border-t-2 border-slate-200 bg-slate-50/80 text-sm font-semibold text-slate-900">
                <td className="px-5 py-3 sm:px-6">All Sections Total</td>
                <td className="px-4 py-3 text-right tabular-nums">{selectedRecord.totalStrength}</td>
                <td className="px-4 py-3 text-right tabular-nums text-emerald-700">
                  {selectedRecord.totalPresent}
                </td>
                <td className="px-4 py-3 text-right tabular-nums text-rose-700">
                  {selectedRecord.totalAbsent}
                </td>
                <td className="px-5 py-3 text-right tabular-nums sm:px-6">
                  {selectedRecord.percentage.toFixed(1)}%
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
    </div>
  )
}
