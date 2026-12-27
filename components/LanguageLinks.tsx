'use client'

export interface Language { lang: string; name: string; href: string }

/** Links to this page in each language; the pick is remembered for the next visit. */
export function LanguageLinks({ current, languages }: { current: string; languages: Language[] }) {
  return languages.map(l => (
    <a key={l.lang} href={l.href} lang={l.lang} aria-current={l.lang === current || undefined}
      onClick={() => { try { localStorage.lang = l.lang } catch {} }}>{l.name}</a>
  ))
}
