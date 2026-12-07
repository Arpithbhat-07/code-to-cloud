import { useState } from 'react'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'pending', label: 'Pending' },
  { id: 'completed', label: 'Completed' },
]

function formatCreatedAt(isoString) {
  if (!isoString) return 'Unknown date'
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return 'Unknown date'
  return date.toLocaleString([], {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function TaskList({
  tasks,
  filter,
  onFilterChange,
  isLoading,
  hasLoadedOnce,
  loadError,
  onRetry,
  busyTaskIds,
  onToggleTask,
  onDeleteTask,
}) {
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)

  const counts = {
    all: tasks.length,
    pending: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'pending') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-5">
      <div className="flex flex-col gap-3 border-b border-slate-800 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-semibold tracking-tight text-slate-100">
            Your Tasks
          </h2>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              disabled={isLoading}
              aria-label="Refresh tasks"
              title="Refresh tasks"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-800 bg-slate-950 text-slate-400 transition-colors hover:border-slate-700 hover:text-slate-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <svg
                className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`}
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
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Filter tasks"
          className="inline-flex flex-wrap gap-1 rounded-md border border-slate-800 bg-slate-950 p-1"
        >
          {FILTERS.map((item) => {
            const active = filter === item.id
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => onFilterChange(item.id)}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                {item.label} ({counts[item.id]})
              </button>
            )
          })}
        </div>
      </div>

      {isLoading && !hasLoadedOnce ? (
        <div className="py-10 text-center text-sm text-slate-400">
          Loading tasks...
        </div>
      ) : loadError && tasks.length === 0 ? (
        <div className="py-10 text-center">
          <p className="text-sm font-medium text-rose-300">
            Unable to load tasks
          </p>
          <p className="mt-1 text-xs text-slate-400">{loadError}</p>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              disabled={isLoading}
              className="mt-4 inline-flex items-center justify-center rounded-md border border-slate-700 bg-slate-800 px-3.5 py-1.5 text-xs font-medium text-slate-100 transition-colors hover:border-slate-600 hover:bg-slate-700 disabled:opacity-50"
            >
              {isLoading ? 'Retrying...' : 'Retry'}
            </button>
          )}
        </div>
      ) : tasks.length === 0 ? (
        <div className="py-10 text-center">
          <p className="text-sm text-slate-400">
            No tasks yet. Create your first task to get started.
          </p>
        </div>
      ) : filteredTasks.length === 0 ? (
        <div className="py-10 text-center">
          <p className="text-sm text-slate-400">
            No {filter} tasks found.
          </p>
        </div>
      ) : (
        <ul className="mt-4 space-y-3">
          {filteredTasks.map((task) => {
            const isBusy = busyTaskIds.has(task.id)
            const isConfirmingDelete = confirmDeleteId === task.id

            return (
              <li
                key={task.id}
                className={`rounded-lg border p-4 transition-colors ${
                  task.completed
                    ? 'border-slate-800/70 bg-slate-950/50'
                    : 'border-slate-800 bg-slate-950/90 hover:border-slate-700'
                }`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                          task.completed
                            ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                            : 'border-blue-500/30 bg-blue-500/10 text-blue-300'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            task.completed ? 'bg-emerald-400' : 'bg-blue-400'
                          }`}
                        />
                        {task.completed ? 'Completed' : 'Pending'}
                      </span>

                      <span className="text-xs text-slate-500">
                        {formatCreatedAt(task.created_at)}
                      </span>
                    </div>

                    <h3
                      className={`mt-2 text-sm font-medium ${
                        task.completed
                          ? 'text-slate-400 line-through'
                          : 'text-slate-100'
                      }`}
                    >
                      {task.title}
                    </h3>

                    {task.description && (
                      <p
                        className={`mt-1 text-xs leading-relaxed ${
                          task.completed ? 'text-slate-500' : 'text-slate-400'
                        }`}
                      >
                        {task.description}
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => onToggleTask(task)}
                      className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isBusy
                        ? 'Updating...'
                        : task.completed
                        ? 'Mark Pending'
                        : 'Mark Complete'}
                    </button>

                    {isConfirmingDelete ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={async () => {
                            await onDeleteTask(task.id)
                            setConfirmDeleteId(null)
                          }}
                          className="rounded-md border border-rose-500/40 bg-rose-600 px-2.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {isBusy ? 'Deleting...' : 'Confirm'}
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => setConfirmDeleteId(task.id)}
                        className="rounded-md border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 transition-colors hover:bg-rose-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
