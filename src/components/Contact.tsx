const contacts = [
  {
    label: "email",
    value: "rana25.vanshika@gmail.com",
    href: "mailto:rana25.vanshika@gmail.com",
  },
  {
    label: "github",
    value: "VanshikaRana07",
    href: "https://github.com/VanshikaRana07",
  },
  {
    label: "linkedin",
    value: "vanshika-rana",
    href: "https://linkedin.com/in/vanshika-rana-a728b8333/",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 max-w-5xl mx-auto border-t border-border">
      <p className="font-mono text-xs text-green tracking-widest uppercase mb-8"> contact</p>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div>
          <h2 className="font-sans text-3xl font-semibold text-text mb-4">
            Let&apos;s work together
          </h2>
          <p className="font-sans text-muted leading-relaxed mb-6">
            I&apos;m currently open to freelance opportunities and internships.
For project collaborations or professional inquiries, you can contact me through the details below.
          </p>
          <a
            href="mailto:ranav@example.com"
            className="inline-block font-mono text-sm bg-primary text-bg px-6 py-3 rounded hover:bg-primary/90 transition-all duration-200 active:scale-95"
          >
            say hello →
          </a>
        </div>

        <div className="space-y-3">
          {contacts.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 border border-border rounded-lg px-4 py-3 bg-surface hover:border-primary/60 hover:bg-primary/5 transition-all duration-200 group"
            >
              <span className="font-mono text-xs text-green min-w-[70px]">{c.label}</span>
              <span className="font-sans text-sm text-muted group-hover:text-primary transition-colors">
                {c.value}
              </span>
              <span className="ml-auto font-mono text-xs text-muted group-hover:text-primary transition-colors">↗</span>
            </a>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-20 pt-8 border-t border-border text-center">
        <p className="font-mono text-xs text-muted">
          built with{' '}
          <span className="text-primary">Next.js</span> ·{' '}
          <span className="text-primary">Tailwind CSS</span> · deployed on{' '}
          <span className="text-primary">Vercel</span>
        </p>
        <p className="font-mono text-xs text-muted/50 mt-2">© 2025 Ranav</p>
      </div>
    </section>
  )
}
