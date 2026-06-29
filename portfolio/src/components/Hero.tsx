export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center pt-24 pb-16 px-6 max-w-5xl mx-auto">
      
      {/* Availability badge */}
      <div className="animate-fade-up delay-1">
        <span className="inline-flex items-center gap-2 font-mono text-xs text-green bg-green/10 border border-green/30 px-3 py-1 rounded-full mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-green animate-pulse" />
          available for freelance work
        </span>
      </div>

      {/* Heading */}
      <div className="animate-fade-up delay-2">
        <p className="font-mono text-muted text-sm mb-3">
          <span className="text-primary">$</span> whoami
        </p>

        <h1 className="font-sans text-4xl md:text-6xl font-semibold text-text leading-tight mb-4">
          Hi, I&apos;m{" "}
          <span className="text-primary">Vanshika Rana</span>
          <br />
          Frontend Developer & UI/UX Designer
        </h1>
      </div>

      {/* Description */}
      <div className="animate-fade-up delay-3">
        <p className="font-sans text-muted text-lg max-w-xl leading-relaxed mb-8">
          I design and develop modern, responsive web applications focused on
          clean UI and great user experience. Passionate about building
          interactive digital products using React and modern web technologies.
        </p>
      </div>

      {/* Buttons */}
      <div className="animate-fade-up delay-4 flex flex-wrap gap-4">
        <a
          href="#projects"
          className="font-mono text-sm bg-green text-bg px-6 py-3 rounded hover:bg-green/90 transition-all duration-200 active:scale-95"
        >
          view my work →
        </a>

        <a
          href="#contact"
          className="font-mono text-sm border border-border text-muted px-6 py-3 rounded hover:border-primary hover:text-primary transition-all duration-200"
        >
          get in touch
        </a>
      </div>

      {/* Stats row */}
      <div className="animate-fade-up delay-5 mt-16 flex flex-wrap gap-8 border-t border-border pt-8">
        {[
          { num: "8+", label: "projects built" },
          { num: "CSE", label: "student developer" },
          { num: "∞", label: "learning mindset" },
        ].map((s) => (
          <div key={s.label}>
            <p className="font-mono text-primary text-2xl font-medium">
              {s.num}
            </p>
            <p className="font-sans text-muted text-sm">{s.label}</p>
          </div>
        ))}
      </div>

    </section>
  );
}