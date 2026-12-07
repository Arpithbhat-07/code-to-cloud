import { useCallback, useEffect, useRef, useState } from 'react'
import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
} from '../services/api'
import TaskOverview from './TaskOverview'
import TaskForm from './TaskForm'
import TaskList from './TaskList'

export default function TaskManager({
  refreshTrigger = 0,
  onRetryAll,
  onBackendError,
  onBackendSuccess,
}) {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')
  const [isLoading, setIsLoading] = useState(true)
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [busyTaskIds, setBusyTaskIds] = useState(() => new Set())
  const [loadError, setLoadError] = useState('')
  const [actionError, setActionError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const isSubmittingRef = useRef(false)
  const inFlightTaskIdsRef = useRef(new Set())
  const loadRequestIdRef = useRef(0)

  const loadTasks = useCallback(
    async (signal) => {
      const requestId = ++loadRequestIdRef.current
      setIsLoading(true)
      setLoadError('')

      try {
        const data = await getTasks(signal)
        if (signal?.aborted || requestId !== loadRequestIdRef.current) return
        setTasks(Array.isArray(data) ? data : [])
        setHasLoadedOnce(true)
        onBackendSuccess?.()
      } catch (err) {
        if (err.name === 'AbortError' && signal?.aborted) return
        if (requestId !== loadRequestIdRef.current) return
        const message = err.message || 'Failed to load tasks from the backend.'
        setLoadError(message)
        onBackendError?.(message)
      } finally {
        if (!signal?.aborted && requestId === loadRequestIdRef.current) {
          setIsLoading(false)
        }
      }
    },
    [onBackendError, onBackendSuccess]
  )

  useEffect(() => {
    const controller = new AbortController()
    loadTasks(controller.signal)
    return () => {
      controller.abort()
    }
  }, [loadTasks, refreshTrigger])

  const setTaskBusy = (taskId, busy) => {
    if (busy) {
      inFlightTaskIdsRef.current.add(taskId)
    } else {
      inFlightTaskIdsRef.current.delete(taskId)
    }
    setBusyTaskIds(new Set(inFlightTaskIdsRef.current))
  }

  const handleCreateTask = async (payload) => {
    if (isSubmittingRef.current) return false
    isSubmittingRef.current = true
    setIsSubmitting(true)
    setActionError('')
    setSuccessMessage('')

    try {
      const created = await createTask(payload)
      setTasks((prev) => [created, ...prev])
      setHasLoadedOnce(true)
      setLoadError('')
      setSuccessMessage(`Task "${created.title}" created.`)
      onBackendSuccess?.()
      return true
    } catch (err) {
      const message = err.message || 'Failed to create task.'
      setActionError(message)
      onBackendError?.(message)
      return false
    } finally {
      isSubmittingRef.current = false
      setIsSubmitting(false)
    }
  }

  const handleToggleTask = async (task) => {
    if (inFlightTaskIdsRef.current.has(task.id)) return
    setTaskBusy(task.id, true)
    setActionError('')
    setSuccessMessage('')

    try {
      const updated = await updateTask(task.id, { completed: !task.completed })
      setTasks((prev) =>
        prev.map((item) => (item.id === task.id ? updated : item))
      )
      onBackendSuccess?.()
    } catch (err) {
      const message = err.message || 'Failed to update task status.'
      setActionError(message)
      onBackendError?.(message)
    } finally {
      setTaskBusy(task.id, false)
    }
  }

  const handleDeleteTask = async (taskId) => {
    if (inFlightTaskIdsRef.current.has(taskId)) return
    setTaskBusy(taskId, true)
    setActionError('')
    setSuccessMessage('')

    try {
      await deleteTask(taskId)
      setTasks((prev) => prev.filter((item) => item.id !== taskId))
      setSuccessMessage('Task deleted.')
      onBackendSuccess?.()
    } catch (err) {
      const message = err.message || 'Failed to delete task.'
      setActionError(message)
      onBackendError?.(message)
    } finally {
      setTaskBusy(taskId, false)
    }
  }

  const handleRetry = () => {
    if (onRetryAll) {
      onRetryAll()
    } else {
      loadTasks()
    }
  }

  const visibleError = actionError || loadError

  return (
    <section className="py-8 sm:py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
          Task Manager
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Manage your tasks in one place.
        </p>
      </div>

      {visibleError && (
        <div
          role="alert"
          className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-md border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-300"
        >
          <span>{visibleError}</span>
          <div className="flex items-center gap-3">
            {loadError && (
              <button
                type="button"
                onClick={handleRetry}
                disabled={isLoading}
                className="rounded border border-rose-400/40 bg-rose-500/20 px-2.5 py-1 font-medium text-rose-100 transition-colors hover:bg-rose-500/30 disabled:opacity-50"
              >
                Retry
              </button>
            )}
            {actionError && (
              <button
                type="button"
                onClick={() => setActionError('')}
                className="text-rose-200 hover:text-white"
              >
                Dismiss
              </button>
            )}
          </div>
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          className="mb-4 flex items-center justify-between gap-3 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300"
        >
          <span>{successMessage}</span>
          <button
            type="button"
            onClick={() => setSuccessMessage('')}
            className="text-emerald-200 hover:text-white"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="space-y-6">
        <TaskOverview tasks={tasks} />
        <TaskForm onCreateTask={handleCreateTask} isSubmitting={isSubmitting} />
        <TaskList
          tasks={tasks}
          filter={filter}
          onFilterChange={setFilter}
          isLoading={isLoading}
          hasLoadedOnce={hasLoadedOnce}
          loadError={loadError}
          onRetry={handleRetry}
          busyTaskIds={busyTaskIds}
          onToggleTask={handleToggleTask}
          onDeleteTask={handleDeleteTask}
        />
      </div>
    </section>
  )
}
