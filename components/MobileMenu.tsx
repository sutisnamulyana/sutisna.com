'use client'
import type { ReactNode } from 'react'
import { LanguageLinks, type Language } from './LanguageLinks'
import { useDismiss } from './useDismiss'

/** The burger menu on phones: the pages, then the languages. */
export function MobileMenu({ label, languageLabel, current, languages, children }: {
  label: string; languageLabel: string; current: string; languages: Language[]; children: ReactNode
}) {
  const ref = useDismiss()
  // Closed on a pick, so it isn't still open after going back.
  const close = () => { ref.current!.open = false }
  return (
    <details className="burger" ref={ref}>
      <summary aria-label={label}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path className="bars" d="M4 7h16M4 12h16M4 17h16" /><path className="cross" d="M6 6l12 12M18 6L6 18" /></svg>
      </summary>
      <div onClick={close}>
        <nav aria-label={label}>{children}</nav>
        <nav aria-label={languageLabel}><LanguageLinks current={current} languages={languages} /></nav>
      </div>
    </details>
  )
}
