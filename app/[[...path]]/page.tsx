import type { Metadata } from 'next'
import { Header } from '@/components/Header'
import { Home } from '@/components/Home'
import { Blog } from '@/components/Blog'
import { About } from '@/components/About'
import { PostPage } from '@/components/PostPage'
import { SHOWN, TEXTS } from '@/lib/i18n'
import { allPaths, resolve, type Params } from '@/lib/routes'

export const dynamicParams = false
export const generateStaticParams = () => allPaths().map(path => ({ path }))

const SITE = 'https://sutisna.com'

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const route = resolve((await params).path)
  const t = TEXTS[route.lang]
  const title = route.page === 'home' ? 'Sutisna.com'
    : route.page === 'post' ? route.post.versions[route.lang]!.title : t.nav[route.page]
  const languages = Object.fromEntries(SHOWN.flatMap(l => route.alternates[l] ? [[l, route.alternates[l]]] : []))
  const own = route.alternates[route.lang]!
  return {
    metadataBase: new URL(SITE), title, description: t.description, authors: [{ name: 'Sutisna' }],
    alternates: { canonical: own, languages: { ...languages, 'x-default': route.alternates.id ?? own } },
  }
}

export default async function Page({ params }: { params: Params }) {
  const route = resolve((await params).path)
  const { lang } = route
  return (
    <>
      <Header lang={lang} active={route.page === 'post' ? 'blog' : route.page} alternates={route.alternates} />
      <main>
        {route.page === 'home' && <Home lang={lang} />}
        {route.page === 'blog' && <Blog lang={lang} />}
        {route.page === 'about' && <About lang={lang} />}
        {route.page === 'post' && <PostPage lang={lang} post={route.post} />}
      </main>
      <footer className="flex flex-wrap justify-between gap-x-6 gap-y-1 pt-18 pb-24 text-[15px] text-muted">
        <span>Sutisna.com</span>
        <a href="https://sawala.cloud" className="text-muted hover:text-text">Powered by Sawala Cloud</a>
      </footer>
    </>
  )
}
