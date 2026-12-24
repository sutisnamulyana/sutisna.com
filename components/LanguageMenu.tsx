'use client'
import { useEffect, useRef } from 'react'

export function LanguageMenu({ label, current, languages }: { label: string; current: string; languages: { lang: string; name: string; href: string }[] }) {
  const ref = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const click = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) ref.current!.open = false }
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || !ref.current?.open) return
      ref.current.open = false
      ref.current.querySelector('summary')?.focus()
    }
    document.addEventListener('click', click)
    document.addEventListener('keydown', key)
    return () => { document.removeEventListener('click', click); document.removeEventListener('keydown', key) }
  }, [])
  return (
    <details className="langs" ref={ref}>
      <summary><span className="sr-only">{label}: </span>{languages.find(l => l.lang === current)?.name}</summary>
      <nav aria-label={label}>
        {languages.map(l => (
          <a key={l.lang} href={l.href} lang={l.lang} aria-current={l.lang === current || undefined}
            onClick={() => { try { localStorage.lang = l.lang } catch {} }}>{l.name}</a>
        ))}
      </nav>
    </details>
  )
}
