import { useState } from 'react'

export default function TaskForm({ onCreateTask, isSubmitting }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [validationError, setValidationError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()

    const trimmedTitle = title.trim()
    if (!trimmedTitle) {
      setValidationError('Please enter a task title.')
      return
    }

    setValidationError('')
    const success = await onCreateTask({
      title: trimmedTitle,
      description: description.trim(),
    })

    if (success) {
      setTitle('')
      setDescription('')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-slate-800 bg-slate-900/60 p-5"
      noValidate
    >
      <h2 className="text-base font-semibold tracking-tight text-slate-100">
        Add a Task
      </h2>

      <div className="mt-4 space-y-4">
        <div>
          <label
            htmlFor="task-title"
            className="block text-xs font-medium text-slate-300"
          >
            Title <span className="text-rose-400">*</span>
          </label>
          <input
            id="task-title"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value)
              if (validationError) setValidationError('')
            }}
            placeholder="e.g., Prepare project presentation"
            maxLength={200}
            disabled={isSubmitting}
            className="mt-1.5 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
          />
          {validationError && (
            <p className="mt-1.5 text-xs text-rose-400">{validationError}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="task-description"
            className="block text-xs font-medium text-slate-300"
          >
            Description <span className="text-slate-500">(optional)</span>
          </label>
          <textarea
            id="task-description"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add notes or details..."
            maxLength={1000}
            disabled={isSubmitting}
            className="mt-1.5 w-full resize-none rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Adding Task...' : 'Add Task'}
          </button>
        </div>
      </div>
    </form>
  )
}
