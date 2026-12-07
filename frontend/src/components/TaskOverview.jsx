export default function TaskOverview({ tasks }) {
  const total = tasks.length
  const completed = tasks.filter((task) => task.completed).length
  const pending = total - completed

  const stats = [
    {
      label: 'Total Tasks',
      value: total,
      accent: 'text-slate-100',
      border: 'border-slate-800',
    },
    {
      label: 'Pending',
      value: pending,
      accent: 'text-blue-400',
      border: 'border-slate-800',
    },
    {
      label: 'Completed',
      value: completed,
      accent: 'text-emerald-400',
      border: 'border-slate-800',
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`rounded-lg border ${stat.border} bg-slate-900/60 p-4`}
        >
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            {stat.label}
          </p>
          <p className={`mt-2 text-2xl font-semibold tracking-tight ${stat.accent}`}>
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  )
}
