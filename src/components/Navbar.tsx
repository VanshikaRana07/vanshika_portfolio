'use client'
import { useState } from 'react'

const links = ['about', 'skills', 'projects', 'contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-bg/80 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="font-mono text-primary text-sm tracking-widest hover:brightness-110 transition-all">
          Vanshika Rana
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l}`}
              className="font-mono text-xs text-muted hover:text-primary transition-colors duration-200"
            >
              {l}
            </a>
          ))}
          <a
            href="/resume.pdf"
            className="font-mono text-xs border border-primary text-primary px-4 py-1.5 rounded hover:bg-primary hover:text-bg transition-all duration-200"
          >
            resume
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-muted hover:text-primary font-mono text-xs"
          onClick={() => setOpen(!open)}
        >
          {open ? '[x]' : '[=]'}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-border px-6 py-4 flex flex-col gap-4 bg-bg">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l}`}
              onClick={() => setOpen(false)}
              className="font-mono text-sm text-muted hover:text-primary transition-colors"
            >
              $ cd /{l}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
