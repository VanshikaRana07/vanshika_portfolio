const projects = [
  {
    name: 'TaskFlow',
    desc: 'A full-stack task management application with user authentication and CRUD operations.',
    tech: ['React', 'Node.js', 'MongoDB'],
    lang: 'JavaScript',
  },
  {
    name: 'Portfolio Website',
    desc: 'A modern developer portfolio built with Next.js and Tailwind CSS featuring responsive design and smooth animations.',
    tech: ['Next.js', 'Tailwind CSS'],
    lang: 'JavaScript',
  },
  {
    name: 'DSA Tracker',
    desc: 'A platform to track coding practice, visualize progress, and organize solved Data Structures and Algorithms problems.',
    tech: ['React', 'Java', 'Local Storage'],
    lang: 'Java',
  },
]

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 px-6 max-w-5xl mx-auto border-t border-border"
    >
      <p className="font-mono text-xs text-green tracking-widest uppercase mb-8">
        projects
      </p>

      <div className="grid md:grid-cols-3 gap-5">
        {projects.map((p) => (
          <div
            key={p.name}
            className="border border-border rounded-lg bg-surface p-5 hover:border-primary/60 transition-all duration-200 group flex flex-col"
          >
            {/* Top Row */}
            <div className="flex items-center justify-between mb-3">
              <svg
                className="w-8 h-8 text-primary opacity-60"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 7a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"
                />
              </svg>

              <span className="font-mono text-xs text-red-400 bg-red-400/10 border border-red-400/20 px-2 py-0.5 rounded-full">
                {p.lang}
              </span>
            </div>

            {/* Project Name */}
            <h3 className="font-mono text-sm text-primary font-medium mb-2 group-hover:underline">
              {p.name}
            </h3>

            {/* Description */}
            <p className="font-sans text-xs text-muted leading-relaxed mb-4 flex-1">
              {p.desc}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="font-mono text-xs text-muted bg-bg border border-border px-2 py-0.5 rounded"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Footer */}
            <div className="border-t border-border pt-3">
              <span className="font-mono text-xs text-primary">
                Featured Project
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}