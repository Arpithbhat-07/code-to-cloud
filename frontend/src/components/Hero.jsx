export default function Hero() {
  return (
    <section className="py-12 sm:py-16">
      <div className="inline-flex items-center gap-2 rounded-md border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
        <svg
          className="h-3.5 w-3.5 text-blue-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8" />
          <path d="M12 17v4" />
        </svg>
        <span>Full-Stack Demonstration Project</span>
      </div>

      <h1 className="mt-5 text-3xl font-semibold tracking-tight text-slate-50 sm:text-5xl">
        From Code to Cloud.
      </h1>

      <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
        Live demonstration dashboard for the{' '}
        <span className="text-slate-200">
          Code to Cloud: Deploy Your First Full-Stack Application
        </span>{' '}
        workshop. Built to showcase how a React frontend communicates with a
        FastAPI backend across local development and cloud environments.
      </p>
    </section>
  )
}
