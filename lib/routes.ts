import { pathFor, posts, versionFor, type Post } from './content'
import { SHOWN, href, type Lang } from './i18n'

export type Params = Promise<{ path?: string[] }>
type Addresses = Partial<Record<Lang, string>>
export type Route = {
  /** Language of the menus; a post itself can be in another one. */
  lang: Lang
  /** This page in every shown language, for the dropdown. */
  languages: Addresses
  /** Real language versions only, for search engines. */
  alternates: Addresses
  canonical: string
} & (
  | { page: 'home' | 'blog' | 'about' }
  | { page: 'post'; post: Post }
)

const routes = new Map<string, Route>()
for (const [page, name] of [['home', ''], ['blog', 'blog'], ['about', 'content']] as const) {
  const languages = Object.fromEntries(SHOWN.map(l => [l, href(l, name)]))
  for (const lang of SHOWN) routes.set(href(lang, name), { page, lang, languages, alternates: languages, canonical: href(lang, name) })
}
for (const post of posts) {
  const languages = Object.fromEntries(SHOWN.map(l => [l, pathFor(post, l)]))
  const alternates = Object.fromEntries(SHOWN.filter(l => post.versions[l]).map(l => [l, pathFor(post, l)]))
  for (const lang of SHOWN) {
    const path = pathFor(post, lang)
    if (routes.has(path)) throw new Error(`Two posts share the address ${path}`)
    routes.set(path, { page: 'post', lang, languages, alternates, canonical: pathFor(post, versionFor(post, lang).lang), post })
  }
}

export const allPaths = () => [...routes.keys()].map(p => p.split('/').filter(Boolean))

export function resolve(path: string[] = []): Route {
  const key = '/' + path.map(decodeURIComponent).join('/')
  const route = routes.get(key)
  if (!route) throw new Error(`Unknown page ${key}`)
  return route
}
