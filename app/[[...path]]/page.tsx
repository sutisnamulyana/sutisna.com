import type { Metadata } from 'next'
import { Header } from '@/components/Header'
import { Home } from '@/components/Home'
import { Blog } from '@/components/Blog'
import { About } from '@/components/About'
import { PostPage } from '@/components/PostPage'
import { versionFor } from '@/lib/content'
import { SITE, TEXTS } from '@/lib/i18n'
import { allPaths, resolve, type Params } from '@/lib/routes'

export const dynamicParams = false
export const generateStaticParams = () => allPaths().map(path => ({ path }))

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const route = resolve((await params).path)
  const t = TEXTS[route.lang]
  const version = route.page === 'post' ? versionFor(route.post, route.lang) : null
  const title = version?.title ?? (route.page === 'home' || route.page === 'post' ? 'Sutisna.com' : t.nav[route.page])
  const { canonical, alternates } = route
  // A post shown under other menus is a copy: it only points to the real version.
  const copy = !alternates[route.lang]
  return {
    metadataBase: new URL(SITE), title, description: t.description, authors: [{ name: 'Sutisna' }],
    alternates: { canonical, ...(!copy && { languages: { ...alternates, 'x-default': alternates.id ?? canonical } }) },
    // The preview card when a link is shared.
    openGraph: {
      title, description: t.description, url: canonical, siteName: 'Sutisna.com', type: version ? 'article' : 'website',
      locale: TEXTS[version?.lang ?? route.lang].locale.replace('-', '_'), ...(version?.cover && { images: [version.cover] }),
    },
    twitter: { card: version?.cover ? 'summary_large_image' : 'summary' },
  }
}

export default async function Page({ params }: { params: Params }) {
  const route = resolve((await params).path)
  const { lang } = route
  return (
    <>
      <Header lang={lang} active={route.page === 'post' ? 'blog' : route.page} languages={route.languages} />
      <main>
        {route.page === 'home' && <Home lang={lang} />}
        {route.page === 'blog' && <Blog lang={lang} />}
        {route.page === 'about' && <About lang={lang} />}
        {route.page === 'post' && <PostPage lang={lang} post={route.post} />}
      </main>
      <footer className="flex flex-wrap justify-between gap-x-6 gap-y-1 pt-18 pb-24 text-[15px] text-muted">
        <span>Sutisna.com</span>
        <a href="https://sawala.cloud" target="_blank" rel="noopener" className="text-muted hover:text-text">Powered by Sawala Cloud</a>
      </footer>
    </>
  )
}
