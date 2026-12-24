import { SOCIAL, TEXTS, type Lang } from '@/lib/i18n'

export function About({ lang }: { lang: Lang }) {
  const t = TEXTS[lang]
  return (
    <>
      <h1 className="page-title mb-9">{t.nav.about}</h1>
      <div className="body"><p>{t.about}</p></div>
      <ul className="social">
        {SOCIAL.map(([name, url]) => <li key={name}><a href={url} target="_blank" rel="noopener">{name}</a></li>)}
      </ul>
      <img className="cover" src="/img/sutisnasnow.jpg" alt={t.photo} />
    </>
  )
}
