import { formatShortDate } from '../utils/calculations'

export default function EventsTable({ events = [], printMode = false }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white shadow-xs print-break-inside-avoid">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Events & Activities</h2>
          {!printMode && (
            <p className="mt-0.5 text-xs text-slate-500">
              Co-curricular, technical, and leadership participation records
            </p>
          )}
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700">
          Total Events Participated:{' '}
          <span className="font-semibold tabular-nums text-slate-900">{events.length}</span>
        </div>
      </div>

      {events.length === 0 ? (
        <div className="px-6 py-10 text-center text-sm text-slate-500">
          No event participation records available for this student.
        </div>
      ) : (
        <div className="table-scroll overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-5 py-3 sm:px-6">Event Name</th>
                <th className="px-4 py-3">Event Category</th>
                <th className="px-4 py-3">Event Date</th>
                <th className="px-4 py-3">Participation Status</th>
                <th className="px-5 py-3 sm:px-6">Achievement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {events.map((event) => (
                <tr key={event.id} className="hover:bg-slate-50/60">
                  <td className="px-5 py-3.5 font-medium text-slate-900 sm:px-6">
                    {event.name}
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">{event.category}</td>
                  <td className="px-4 py-3.5 tabular-nums text-slate-600">
                    {formatShortDate(event.date)}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                      {event.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-slate-700 sm:px-6">
                    {event.achievement || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
