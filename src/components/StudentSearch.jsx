import { Search, X } from 'lucide-react'

export default function StudentSearch({
  value,
  onChange,
  onSearch,
  onClear,
  errorMessage,
  placeholder = 'Search using Student ID or MRU ID',
  helperText,
}) {
  const handleSubmit = (event) => {
    event.preventDefault()
    onSearch(value)
  }

  return (
    <div className="w-full">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
        role="search"
      >
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            aria-label={placeholder}
            className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
          {value && (
            <button
              type="button"
              onClick={onClear}
              className="absolute right-2.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="submit"
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#0f1e36] px-5 text-sm font-medium text-white transition-colors hover:bg-[#162a4a] sm:flex-initial"
          >
            <Search className="h-4 w-4" />
            <span>Search</span>
          </button>
          {value && (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              Clear
            </button>
          )}
        </div>
      </form>

      {errorMessage ? (
        <div
          role="alert"
          className="mt-2.5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs text-rose-700 sm:text-sm"
        >
          {errorMessage}
        </div>
      ) : helperText ? (
        <p className="mt-2 text-xs text-slate-500">{helperText}</p>
      ) : null}
    </div>
  )
}
