import { SHOWN, TEXTS, href, type Lang } from '@/lib/i18n'
import { LanguageMenu } from './LanguageMenu'
import { ThemeButton } from './ThemeButton'

type Page = 'home' | 'blog' | 'about'
const FILES: Record<Page, string> = { home: '', blog: 'blog', about: 'content' }

export function Header({ lang, active, alternates }: { lang: Lang; active: Page; alternates: Partial<Record<Lang, string>> }) {
  const t = TEXTS[lang]
  const languages = SHOWN.flatMap(l => alternates[l] ? [{ lang: l, name: TEXTS[l].name, href: alternates[l] }] : [])
  return (
    <header className="site">
      <a className="name" href={href(lang)}>Sutisna.com</a>
      <nav className="menu" aria-label={t.menu}>
        {(Object.keys(FILES) as Page[]).map(p => (
          <a key={p} href={href(lang, FILES[p])} aria-current={p === active ? 'page' : undefined}>{t.nav[p]}</a>
        ))}
      </nav>
      <div className="tools">
        {languages.length > 1 && <LanguageMenu label={t.pickLanguage} current={lang} languages={languages} />}
        <ThemeButton dark={t.dark} light={t.light} />
      </div>
    </header>
  )
}
