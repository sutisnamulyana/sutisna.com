import { pathFor, posts, versionFor } from '@/lib/content'
import { TEXTS, TOPICS, TOPIC_IMAGES, formatDate, href, type Lang } from '@/lib/i18n'

export function Home({ lang }: { lang: Lang }) {
  const t = TEXTS[lang]
  // The newest post per topic, in this language if there is one. Newest topic first.
  const cards = TOPICS
    .map(topic => ({ topic, post: posts.find(p => p.topic === topic && p.versions[lang]) ?? posts.find(p => p.topic === topic) }))
    .flatMap(c => c.post ? [{ topic: c.topic, post: c.post }] : [])
    .sort((a, b) => posts.indexOf(a.post) - posts.indexOf(b.post))
  return (
    <>
      <h1 className="home-title">{t.latest}</h1>
      <ul className="topics">
        {cards.map(({ topic, post }) => {
          const v = versionFor(post, lang)
          return (
            <li key={topic}>
              <img src={v.cover ?? TOPIC_IMAGES[topic]} alt="" />
              <div>
                <a className="topic" href={`${href(lang, 'blog')}#${topic}`}>{t.topics[topic]}</a>
                <a className="title" href={pathFor(post, lang)} lang={v.lang === lang ? undefined : v.lang}>{v.title}</a>
                <time dateTime={post.day}>{formatDate(lang, post.day, 'short')}</time>
              </div>
            </li>
          )
        })}
      </ul>
      <a className="button" href={href(lang, 'blog')}>{t.allPosts}</a>
    </>
  )
}
