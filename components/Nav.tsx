'use client'
import { useState } from 'react'
import { Logo } from './Logo'
import { useTheme } from '@/lib/hooks'

const links = [
  ['How it works', '#how'],
  ['Scanner', '#scanner'],
  ['Features', '#features'],
  ['Exchanges', '#exchanges'],
  ['Pricing', '#pricing'],
  ['FAQ', '#faq'],
]

export function Nav() {
  const { dark, toggle: onToggle } = useTheme()
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-slate-50/80 backdrop-blur dark:border-white/5 dark:bg-ink-950/75">
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Main">
        <a href="#top" aria-label="SoraSignals home"><Logo /></a>
        <ul className="hidden items-center gap-7 text-sm md:flex">
          {links.map(([label, href]) => (
            <li key={href}><a className="muted hover:text-slate-900 dark:hover:text-white" href={href}>{label}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button onClick={onToggle} className="rounded-lg p-2 hover:bg-slate-200/70 dark:hover:bg-white/10" aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>
            {dark ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
            )}
          </button>
          <a href="#pricing" className="btn-primary hidden py-2! sm:inline-flex">Start free</a>
          <button className="rounded-lg p-2 md:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>
      {open && (
        <ul id="mobile-menu" className="container-x flex flex-col gap-1 pb-4 md:hidden">
          {links.map(([label, href]) => (
            <li key={href}><a onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-slate-200/70 dark:hover:bg-white/5" href={href}>{label}</a></li>
          ))}
          <li><a onClick={() => setOpen(false)} href="#pricing" className="btn-primary mt-2 w-full">Start free</a></li>
        </ul>
      )}
    </header>
  )
}
