import { pathFor, posts, versionFor } from '@/lib/content'
import { TEXTS, TOPICS, formatDate, type Lang } from '@/lib/i18n'
import { BlogList } from './BlogList'
import { ToTop } from './ToTop'

export function Blog({ lang }: { lang: Lang }) {
  const t = TEXTS[lang]
  const items = posts.map(p => {
    const v = versionFor(p, lang)
    return { href: pathFor(p, lang), title: v.title, lang: v.lang, topic: p.topic, day: p.day, date: formatDate(lang, p.day, 'dayMonth') }
  })
  return (
    <>
      <BlogList lang={lang} items={items} title={t.nav.blog} topicsLabel={t.topicsLabel} allLanguages={t.allLanguages}
        topics={[{ key: '', name: t.allTopics }, ...TOPICS.map(key => ({ key, name: t.topics[key] }))]} />
      <ToTop label={t.toTop} />
    </>
  )
}
