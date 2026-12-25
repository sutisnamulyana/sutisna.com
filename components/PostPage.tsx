import { localLinks, outline, pathFor, posts, versionFor, type Post } from '@/lib/content'
import { SITE, TEXTS, formatDate, href, type Lang } from '@/lib/i18n'
import { Contents } from './Contents'
import { Progress } from './Progress'
import { Share } from './Share'
import { ToTop } from './ToTop'

export function PostPage({ lang, post }: { lang: Lang; post: Post }) {
  const t = TEXTS[lang], v = versionFor(post, lang)
  // Set only when the article is in another language than the menus around it.
  const own = v.lang === lang ? undefined : v.lang
  const { html, long, headings } = outline(localLinks(v.html, lang))
  const i = posts.indexOf(post)
  const body = <div className="body" lang={own} dangerouslySetInnerHTML={{ __html: html }} />
  const neighbour = (p: Post | undefined, label: string, className?: string) => {
    if (!p) return null
    const n = versionFor(p, lang)
    return <a className={className} href={pathFor(p, lang)}><span>{label}</span><b lang={n.lang === lang ? undefined : n.lang}>{n.title}</b></a>
  }
  return (
    <>
      {long && <Progress />}
      <article>
        <header>
          <p className="byline">
            <a href={`${href(lang, 'blog')}#${post.topic}`}>{t.topics[post.topic]}</a> · <time dateTime={post.day}>{formatDate(lang, post.day, 'long')}</time>
          </p>
          <h1 lang={own}>{v.title}</h1>
        </header>
        {v.cover && <img className="cover" src={v.cover} alt="" />}
        {headings.length ? <div className="with-toc"><Contents label={t.contents} lang={own} headings={headings} />{body}</div> : body}
      </article>
      <Share url={SITE + pathFor(post, v.lang)} title={v.title} label={t.share} copy={t.copyLink} copied={t.copied} question={t.askAi} />
      <nav className="adjacent" aria-label={t.otherPosts}>
        {neighbour(posts[i + 1], t.previous)}
        {neighbour(posts[i - 1], t.next, 'next')}
      </nav>
      {long && <ToTop label={t.toTop} />}
    </>
  )
}
