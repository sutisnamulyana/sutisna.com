import { outline, posts, versionFor, type Post } from '@/lib/content'
import { TEXTS, formatDate, href, type Lang } from '@/lib/i18n'
import { Contents } from './Contents'
import { Progress } from './Progress'
import { ToTop } from './ToTop'

export function PostPage({ lang, post }: { lang: Lang; post: Post }) {
  const t = TEXTS[lang], v = post.versions[lang]!
  const { html, long, headings } = outline(v.html)
  const i = posts.indexOf(post)
  const body = <div className="body" dangerouslySetInnerHTML={{ __html: html }} />
  const neighbour = (p: Post | undefined, label: string, className?: string) => {
    if (!p) return null
    const n = versionFor(p, lang)
    return <a className={className} href={n.path}><span>{label}</span><b lang={n.lang === lang ? undefined : n.lang}>{n.title}</b></a>
  }
  return (
    <>
      {long && <Progress />}
      <article>
        <header>
          <p className="byline">
            <a href={`${href(lang, 'blog')}#${post.topic}`}>{t.topics[post.topic]}</a> · <time dateTime={post.day}>{formatDate(lang, post.day, 'long')}</time>
          </p>
          <h1>{v.title}</h1>
        </header>
        {v.cover && <img className="cover" src={v.cover} alt="" />}
        {headings.length ? <div className="with-toc"><Contents label={t.contents} headings={headings} />{body}</div> : body}
      </article>
      <nav className="adjacent" aria-label={t.otherPosts}>
        {neighbour(posts[i + 1], t.previous)}
        {neighbour(posts[i - 1], t.next, 'next')}
      </nav>
      {long && <ToTop label={t.toTop} />}
    </>
  )
}
