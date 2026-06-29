import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ranav — Full Stack Developer',
  description: 'Portfolio of Ranav, a full-stack developer building fast, modern web applications with Next.js and TypeScript.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="relative">
        <div className="glow-mesh" />
        {children}
      </body>
    </html>
  )
}
