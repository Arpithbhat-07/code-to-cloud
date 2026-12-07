export default function Navbar({ backendStatus = 'checking', onRetry }) {
  const statusStyles = {
    checking: {
      label: 'Checking...',
      dot: 'bg-amber-400',
      text: 'text-amber-300',
    },
    connected: {
      label: 'Connected',
      dot: 'bg-emerald-400',
      text: 'text-emerald-300',
    },
    disconnected: {
      label: 'Disconnected',
      dot: 'bg-rose-400',
      text: 'text-rose-300',
    },
  }[backendStatus]

  return (
    <header className="border-b border-slate-800/80 bg-[#0B0F19]/95">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900">
            <svg
              className="h-4 w-4 text-blue-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
            </svg>
          </div>
          <span className="text-sm font-semibold tracking-tight text-slate-100 sm:text-base">
            Code to Cloud
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div
            role="status"
            aria-label={`API ${statusStyles.label}`}
            className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1 text-xs font-medium"
          >
            <span className={`h-1.5 w-1.5 rounded-full ${statusStyles.dot}`} />
            <span className={statusStyles.text}>{statusStyles.label}</span>
          </div>

          {backendStatus === 'disconnected' && onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="rounded-full border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-700"
            >
              Retry
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
