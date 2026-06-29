const skills = {
  Frontend: ['React', 'Next.js','Tailwind CSS', 'JavaScript' , 'HTML/CSS'],
  Backend: ['Node.js', 'Express', 'Python', 'REST APIs'],
  Tools: ['Git & GitHub', 'Figma', 'Vercel'],
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 max-w-5xl mx-auto border-t border-border">
      <p className="font-mono text-xs text-green tracking-widest uppercase mb-8">skills</p>

      <div className="grid md:grid-cols-3 gap-6">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} className="border border-border rounded-lg bg-surface p-5">
            <p className="font-mono text-xs text-primary mb-4">
              <span className="text-muted">const</span> {category.toLowerCase()} = [
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {items.map((skill) => (
                <span
                  key={skill}
                  className="font-mono text-xs text-text bg-bg/50 backdrop-blur-sm border border-border px-3 py-1.5 rounded-lg hover:border-primary/50 hover:bg-primary/5 hover:-translate-y-0.5 transition-all duration-200 cursor-default shadow-sm"
                >
                  &quot;{skill}&quot;
                </span>
              ))}
            </div>
            <p className="font-mono text-xs text-muted">]</p>
          </div>
        ))}
      </div>
    </section>
  )
}
