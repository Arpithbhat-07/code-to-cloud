import { getApiUrl } from '../services/api'

export default function BackendStatus({
  status = 'checking',
  lastChecked = null,
  errorDetail = '',
  serviceName = '',
  onRetry,
}) {
  const apiUrl = getApiUrl()

  const statusConfig = {
    checking: {
      label: 'Checking...',
      dotClass: 'bg-amber-400',
      badgeClass: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
    },
    connected: {
      label: 'Connected',
      dotClass: 'bg-emerald-400',
      badgeClass: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    },
    disconnected: {
      label: 'Disconnected',
      dotClass: 'bg-rose-400',
      badgeClass: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
    },
  }[status]

  const formattedLastChecked = lastChecked
    ? lastChecked.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })
    : 'Checking...'

  return (
    <section className="border-t border-slate-800/80 py-10">
      <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-slate-100">
              Backend Connection Status
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Live health check against the FastAPI{' '}
              <code className="rounded bg-slate-800 px-1.5 py-0.5 text-xs text-slate-200">
                GET /health
              </code>{' '}
              endpoint.
            </p>
          </div>

          <button
            type="button"
            onClick={onRetry}
            disabled={status === 'checking'}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-medium text-slate-100 transition-colors hover:border-slate-600 hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <svg
              className={`h-4 w-4 ${status === 'checking' ? 'animate-spin' : ''}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
              <path d="M21 3v5h-5" />
            </svg>
            <span>{status === 'checking' ? 'Checking...' : 'Retry Connection'}</span>
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-5 sm:grid-cols-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Backend status
            </p>
            <div className="mt-2">
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${statusConfig.badgeClass}`}
              >
                <span className={`h-2 w-2 rounded-full ${statusConfig.dotClass}`} />
                <span>{statusConfig.label}</span>
              </span>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              API endpoint
            </p>
            <p className="mt-2 truncate font-mono text-sm text-slate-200">
              {apiUrl || 'Not configured'}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Last checked
            </p>
            <p className="mt-2 text-sm text-slate-200">{formattedLastChecked}</p>
          </div>
        </div>

        {status === 'connected' && serviceName && (
          <p className="mt-4 text-xs text-slate-400">
            Service identified as <code className="text-slate-300">{serviceName}</code>.
          </p>
        )}

        {status === 'disconnected' && errorDetail && (
          <p className="mt-4 text-xs text-rose-300/90">{errorDetail}</p>
        )}
      </div>
    </section>
  )
}
