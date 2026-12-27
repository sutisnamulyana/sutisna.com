'use client'
import { LanguageLinks, type Language } from './LanguageLinks'
import { useDismiss } from './useDismiss'

export function LanguageMenu({ label, current, languages }: { label: string; current: string; languages: Language[] }) {
  const ref = useDismiss()
  return (
    <details className="langs" ref={ref}>
      <summary><span className="sr-only">{label}: </span>{languages.find(l => l.lang === current)?.name}</summary>
      <nav aria-label={label}><LanguageLinks current={current} languages={languages} /></nav>
    </details>
  )
}
