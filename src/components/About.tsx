export default function About() {
  return (
    <section id="about" className="py-20 px-6 max-w-5xl mx-auto border-t border-border">
      <p className="font-mono text-xs text-green tracking-widest uppercase mb-8"> about_me</p>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Terminal box */}
        <div className="bg-surface/50 backdrop-blur-sm border border-border rounded-xl overflow-hidden shadow-2xl shadow-primary/5">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-surface/80">
            <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
            <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
            <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
            <span className="font-mono text-xs text-muted ml-2">about.sh</span>
          </div>
          <div className="p-6 font-mono text-sm space-y-4">
            <p>
              <span className="text-green">Hi</span>{' '}
              <span className="text-primary"></span>{' '}
              <span className="text-text"></span>
            </p>
            <p className="text-muted leading-relaxed">
              I am a Computer Science student in {' '}
              <span className="text-text"> Chandigarh University</span>, dedicated to 
              crafting exceptional digital experiences. My focus is on building 
              scalable, user-centric applications using modern web technologies.
            </p>
            <p className="text-muted leading-relaxed">
              I thrive on solving complex problems and am constantly exploring 
              new tools and frameworks to stay at the forefront of the industry.
            </p>
            <p>
              <span className="text-green"></span>{' '}
              <span className="text-muted">
                █<span className="animate-blink">|</span>
              </span>
            </p>
          </div>
        </div>

        {/* Info cards */}
        <div className="space-y-4">
          {[
            { label: 'location', value: 'Punjab, India' },
            { label: 'education', value: 'B.Tech Computer Science' },
            { label: 'focus', value: 'Full-Stack Web Development' },
            { label: 'languages', value: 'Java • JavaScript • Python • HTML • CSS' },
            { label: 'status', value: 'Open to freelance & internships' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-start gap-4 border border-border rounded-lg px-4 py-3 bg-surface hover:border-primary/40 transition-colors duration-200"
            >
              <span className="font-mono text-xs text-green min-w-[90px]">{item.label}</span>
              <span className="font-sans text-sm text-text">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
