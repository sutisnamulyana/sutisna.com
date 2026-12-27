import { SHOWN, TEXTS, href, type Lang } from '@/lib/i18n'
import { LanguageMenu } from './LanguageMenu'
import { MobileMenu } from './MobileMenu'
import { ThemeButton } from './ThemeButton'

type Page = 'home' | 'blog' | 'about'
const FILES: Record<Page, string> = { home: '', blog: 'blog', about: 'content' }

export function Header({ lang, active, languages }: { lang: Lang; active: Page; languages: Partial<Record<Lang, string>> }) {
  const t = TEXTS[lang]
  const pages = (Object.keys(FILES) as Page[]).map(p => (
    <a key={p} href={href(lang, FILES[p])} aria-current={p === active ? 'page' : undefined}>{t.nav[p]}</a>
  ))
  const choices = SHOWN.map(l => ({ lang: l, name: TEXTS[l].name, href: languages[l]! }))
  return (
    <header className="site">
      <a className="name" href={href(lang)}>Sutisna.com</a>
      <nav className="menu" aria-label={t.menu}>{pages}</nav>
      <div className="tools">
        <LanguageMenu label={t.pickLanguage} current={lang} languages={choices} />
        <ThemeButton dark={t.dark} light={t.light} />
        <MobileMenu label={t.menu} languageLabel={t.pickLanguage} current={lang} languages={choices}>{pages}</MobileMenu>
      </div>
    </header>
  )
}
