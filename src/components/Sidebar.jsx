import {
  LayoutDashboard,
  Search,
  CalendarCheck,
  Users,
  FileSpreadsheet,
  Award,
  X,
} from 'lucide-react'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'search', label: 'Student Search', icon: Search },
  { id: 'attendance', label: 'Attendance', icon: CalendarCheck },
  { id: 'headcount', label: 'Headcount', icon: Users },
  { id: 'examinations', label: 'Examination Results', icon: FileSpreadsheet },
  { id: 'events', label: 'Events & Activities', icon: Award },
]

export default function Sidebar({ activeSection, onSelectSection, isOpen, onClose }) {
  const handleSelect = (id) => {
    onSelectSection(id)
    onClose?.()
  }

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-[1px] lg:hidden print:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-60 flex-col bg-[#0f1e36] text-white transition-transform duration-200 ease-out lg:static lg:translate-x-0 print:hidden ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand mark */}
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-600 text-xs font-bold tracking-wider text-white">
              MRU
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-tight text-white">Student 360°</div>
              <div className="text-[11px] text-slate-400">Academic Portal</div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 space-y-1 px-3 py-5" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`group relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-600/20 text-white'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {isActive && (
                  <span
                    className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-r bg-blue-400"
                    aria-hidden="true"
                  />
                )}
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-blue-400' : 'text-slate-400 group-hover:text-slate-200'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </button>
            )
          })}
        </nav>

        {/* Compact footer */}
        <div className="border-t border-white/10 px-5 py-4">
          <div className="text-[11px] font-medium text-slate-300">Academic Year 2025–2026</div>
          <div className="mt-0.5 text-[11px] text-slate-500">Demo · Simulated Records</div>
        </div>
      </aside>
    </>
  )
}
