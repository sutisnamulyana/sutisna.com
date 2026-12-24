'use client'
import { useEffect, useState } from 'react'

const device = () => matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
const current = () => document.documentElement.dataset.theme ?? device()

export function ThemeButton({ dark, light }: { dark: string; light: string }) {
  const [mode, setMode] = useState<string | null>(null)
  useEffect(() => {
    const update = () => setMode(current())
    const query = matchMedia('(prefers-color-scheme: dark)')
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  const toggle = () => {
    const next = current() === 'dark' ? 'light' : 'dark'
    const root = document.documentElement
    // Same as the device: forget the choice and follow the device again.
    const follow = next === device()
    if (follow) delete root.dataset.theme
    else root.dataset.theme = next
    try { if (follow) localStorage.removeItem('theme'); else localStorage.theme = next } catch {}
    setMode(next)
  }
  const label = mode === 'dark' ? light : dark
  return (
    <button className="theme" type="button" onClick={toggle} hidden={!mode} aria-label={label} title={label}>
      {mode === 'dark' ? (
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></svg>
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" /></svg>
      )}
    </button>
  )
}
