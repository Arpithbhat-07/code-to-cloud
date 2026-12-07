const TECHNOLOGIES = [
  {
    name: 'React',
    role: 'Frontend UI',
    description: 'Component-based library for building interactive interfaces.',
    accent: 'text-blue-400',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: 'Vite',
    role: 'Build Tool',
    description: 'Fast development server and optimized production bundler.',
    accent: 'text-violet-400',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />
      </svg>
    ),
  },
  {
    name: 'FastAPI',
    role: 'Backend Framework',
    description: 'High-performance Python web framework with automatic OpenAPI docs.',
    accent: 'text-blue-400',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
      </svg>
    ),
  },
  {
    name: 'Python',
    role: 'Backend Runtime',
    description: 'Readable, versatile language powering the API and data validation.',
    accent: 'text-violet-400',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m16 18 6-6-6-6" />
        <path d="m8 6-6 6 6 6" />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    role: 'Source Control',
    description: 'Version control and repository hosting for collaborative workflows.',
    accent: 'text-slate-300',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="6" cy="6" r="3" />
        <circle cx="18" cy="18" r="3" />
        <path d="M6 9v6a3 3 0 0 0 3 3h6" />
        <circle cx="18" cy="6" r="3" />
        <path d="M18 9v6" />
      </svg>
    ),
  },
  {
    name: 'Vercel',
    role: 'Frontend Hosting',
    description: 'Zero-config cloud platform for deploying static and React apps.',
    accent: 'text-slate-200',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 4 3 20h18L12 4Z" />
      </svg>
    ),
  },
  {
    name: 'Render',
    role: 'Backend Hosting',
    description: 'Cloud platform for running Python web services and REST APIs.',
    accent: 'text-blue-400',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="6" rx="1.5" />
        <rect x="3" y="14" width="18" height="6" rx="1.5" />
        <path d="M7 7h.01" />
        <path d="M7 17h.01" />
      </svg>
    ),
  },
]

export default function TechStack() {
  return (
    <section className="border-t border-slate-800/80 py-10">
      <div className="mb-6 flex items-baseline justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-slate-100">
            Technology Stack
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Core tools and platforms covered in the workshop.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {TECHNOLOGIES.map((tech) => (
          <div
            key={tech.name}
            className="rounded-lg border border-slate-800 bg-slate-900/50 p-4 transition-colors hover:border-slate-700"
          >
            <div className="flex items-center justify-between">
              <div className={`flex h-9 w-9 items-center justify-center rounded-md border border-slate-800 bg-slate-950 ${tech.accent}`}>
                {tech.icon}
              </div>
              <span className="text-xs font-medium text-slate-500">
                {tech.role}
              </span>
            </div>
            <h3 className="mt-3 text-sm font-semibold text-slate-100">
              {tech.name}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              {tech.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
