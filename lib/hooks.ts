'use client'
import { useEffect, useState } from 'react'

/** Adds .is-visible to every .reveal element as it scrolls into view. */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target) }
      }),
      { rootMargin: '0px 0px -10% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export function useTheme() {
  // Server HTML can't know the theme; read what the head script set once mounted.
  const [dark, setDark] = useState(true)
  useEffect(() => { setDark(document.documentElement.classList.contains('dark')) }, [])
  const toggle = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    try { localStorage.setItem('theme', next ? 'dark' : 'light') } catch { /* private mode */ }
  }
  return { dark, toggle }
}

/** Small random walk so the hero card feels live without any network calls. */
export function useJitter(base: number, spread = 0.0006, ms = 1400) {
  const [v, setV] = useState(base)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setV(base * (1 + (Math.random() - 0.5) * spread)), ms)
    return () => clearInterval(id)
  }, [base, spread, ms])
  return v
}

export const fmtPrice = (p: number) =>
  p < 0.01 ? p.toPrecision(4) : p.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: p < 10 ? 4 : 2 })
export const fmtPct = (p: number) => `${p >= 0 ? '+' : ''}${p.toFixed(2)}%`
