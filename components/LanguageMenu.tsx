'use client'
import { useDismiss } from './useDismiss'

export function LanguageMenu({ label, current, languages }: { label: string; current: string; languages: { lang: string; name: string; href: string }[] }) {
  const ref = useDismiss()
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
