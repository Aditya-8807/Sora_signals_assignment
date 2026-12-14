'use client'
import { useReveal } from '@/lib/hooks'

/** Mounts the reveal-on-scroll observer. Renders nothing. */
export function RevealObserver() {
  useReveal()
  return null
}
