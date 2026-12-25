import { readFileSync } from 'node:fs'
import { SHOWN, TOPICS, href, type Lang, type Topic } from './i18n'

interface Entry {
  title: string
  topic?: string
  body?: string
  cover?: string | null
  _row: { id: string; documentId: string; slug: string; locale: string; publishedAt: string }
}

export interface Version {
  lang: Lang
  slug: string
  title: string
  html: string
  cover: string | null
}

export interface Post {
  topic: Topic
  /** Day of publication in Sweden, YYYY-MM-DD. */
  day: string
  original: Version
  versions: Partial<Record<Lang, Version>>
}

const dayInSweden = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Stockholm' })

function load(): Post[] {
  const entries: Entry[] = JSON.parse(readFileSync('.content/posts.json', 'utf8'))
  const shown = entries.filter(e => (SHOWN as readonly string[]).includes(e._row.locale))
  const documents = Map.groupBy(shown, e => e._row.documentId)
  return [...documents.values()].map(group => {
    const first = group.find(e => e._row.id === e._row.documentId) ?? group[0]
    const versions = Object.fromEntries(group.map(e => [e._row.locale, {
      lang: e._row.locale as Lang, slug: e._row.slug, title: e.title, html: embed(e.body ?? ''), cover: e.cover || first.cover || null,
    }])) as Post['versions']
    if (!TOPICS.includes(first.topic as Topic)) throw new Error(`Post "${first.title}" has no valid topic in Kontena`)
    return {
      topic: first.topic as Topic, at: first._row.publishedAt, day: dayInSweden.format(new Date(first._row.publishedAt)),
      original: versions[first._row.locale as Lang]!, versions,
    }
  }).sort((a, b) => Date.parse(b.at) - Date.parse(a.at)).map(({ at: _, ...post }) => post)
}

/** All posts, newest first. */
export const posts = load()

/** The version to show on a site in this language: the translation if there is one, else the original. */
export const versionFor = (post: Post, lang: Lang): Version => post.versions[lang] ?? post.original

/** Address of a post with the menus in this language. Every post has one in each shown language. */
export const pathFor = (post: Post, lang: Lang): string => href(lang, `post-${versionFor(post, lang).slug}`)

const bySlug = new Map<string, Post>()
for (const p of posts) for (const v of Object.values(p.versions)) if (!bySlug.has(v.slug) || v === p.original) bySlug.set(v.slug, p)

/** Old absolute links (sutisna.com/post-x.html) point straight at the new address, in the language of the menus. */
export const localLinks = (html: string, lang: Lang): string => html
  .replace(/href="https?:\/\/(?:www\.)?sutisna\.com\/post-([^"#?]+?)(?:\.html)?"/g, (all, slug) => bySlug.has(slug) ? `href="${pathFor(bySlug.get(slug)!, lang)}"` : all)
  .replace(/(href|src)="https?:\/\/(?:www\.)?sutisna\.com\/img\//g, '$1="/img/')

/** A Spotify or YouTube link alone on a line becomes a player. */
function embed(html: string): string {
  return html.replace(/<p>\s*(?:<a [^>]*href="([^"]+)"[^>]*>\s*(https?:\/\/[^<\s]+)\s*<\/a>|(https?:\/\/[^<\s]+))\s*<\/p>/g, (all, link, _text, bare) => {
    let url: URL
    try { url = new URL((link ?? bare).replace(/&amp;/g, '&')) } catch { return all }
    const host = url.hostname.replace(/^(www|m)\./, '')
    const spotify = host === 'open.spotify.com' && url.pathname.match(/^\/(?:intl-\w+\/)?(episode|show|track|album|playlist)\/(\w+)$/)
    if (spotify) return `<iframe title="Spotify" src="https://open.spotify.com/embed/${spotify[1]}/${spotify[2]}" height="352" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" style="border-radius:12px"></iframe>`
    const video = host === 'youtu.be' ? url.pathname.slice(1) : host === 'youtube.com' ? url.searchParams.get('v') ?? url.pathname.match(/^\/shorts\/([\w-]+)/)?.[1] : null
    if (video && /^[\w-]{6,}$/.test(video)) return `<iframe title="YouTube" src="https://www.youtube-nocookie.com/embed/${video}" style="aspect-ratio:16/9" allow="encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`
    return all
  })
}

export interface Heading { id: string; text: string }

const decode = (s: string) => s.replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')

/** Long posts (300+ words) get a progress line; with 3+ headings also a table of contents. */
export function outline(html: string): { html: string; long: boolean; headings: Heading[] } {
  const long = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length >= 300
  if (!long) return { html, long, headings: [] }
  const seen = new Set<string>(), headings: Heading[] = []
  const marked = html.replace(/<(h[23])([^>]*)>([\s\S]*?)<\/\1>/g, (all, tag, attrs, inner) => {
    const text = decode(inner.replace(/<[^>]+>/g, '')).trim()
    if (!text) return all
    const base = text.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'bagian'
    let id = base
    for (let n = 2; seen.has(id); n++) id = `${base}-${n}`
    seen.add(id)
    headings.push({ id, text })
    return `<${tag}${attrs.replace(/ id="[^"]*"/, '')} id="${id}">${inner}</${tag}>`
  })
  return headings.length < 3 ? { html, long, headings: [] } : { html: marked, long, headings }
}
