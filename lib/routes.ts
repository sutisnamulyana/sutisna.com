import { posts, type Post } from './content'
import { SHOWN, href, type Lang } from './i18n'

export type Params = Promise<{ path?: string[] }>
type Alternates = Partial<Record<Lang, string>>
export type Route = { lang: Lang; alternates: Alternates } & (
  | { page: 'home' | 'blog' | 'about' }
  | { page: 'post'; post: Post }
)

const routes = new Map<string, Route>()
for (const [page, name] of [['home', ''], ['blog', 'blog'], ['about', 'content']] as const) {
  const alternates = Object.fromEntries(SHOWN.map(l => [l, href(l, name)]))
  for (const lang of SHOWN) routes.set(href(lang, name), { page, lang, alternates })
}
for (const post of posts) {
  const versions = Object.values(post.versions)
  const alternates = Object.fromEntries(versions.map(v => [v.lang, v.path]))
  for (const v of versions) {
    if (routes.has(v.path)) throw new Error(`Two posts share the address ${v.path}`)
    routes.set(v.path, { page: 'post', lang: v.lang, alternates, post })
  }
}

export const allPaths = () => [...routes.keys()].map(p => p.split('/').filter(Boolean))

export function resolve(path: string[] = []): Route {
  const key = '/' + path.map(decodeURIComponent).join('/')
  const route = routes.get(key)
  if (!route) throw new Error(`Unknown page ${key}`)
  return route
}
