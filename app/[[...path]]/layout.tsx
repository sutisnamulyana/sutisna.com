import type { ReactNode } from 'react'
import '../globals.css'
import { resolve, type Params } from '@/lib/routes'
import { SHOWN } from '@/lib/i18n'

// Runs before the page is drawn, so it never flashes in the wrong mode.
const THEME = `{let t;try{t=localStorage.theme}catch{}if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}`

// Root home page only: a language picked earlier wins, then the device's languages.
const DETECT_LANGUAGE = `{let s;try{s=localStorage.lang}catch{}
const shown=${JSON.stringify(SHOWN)},l=[new URLSearchParams(location.search).get('lang'),s,...navigator.languages.map(x=>x.slice(0,2))].find(x=>shown.includes(x));
if(l&&l!=='id'&&!/bot|crawl|spider|slurp|preview/i.test(navigator.userAgent))location.replace('/'+l)}`

// Counts visits on the real domain only, not on test sites.
const ANALYTICS = `if(/(^|\\.)sutisna\\.com$/.test(location.hostname)){const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=G-4587FDZJ5H';document.head.append(s);
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','G-4587FDZJ5H')}`

export default async function RootLayout({ children, params }: { children: ReactNode; params: Params }) {
  const { path = [] } = await params
  const { lang } = resolve(path)
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        {path.length === 0 && <script dangerouslySetInnerHTML={{ __html: DETECT_LANGUAGE }} />}
        <script dangerouslySetInnerHTML={{ __html: THEME }} />
        {/* No favicon for now; this stops browsers from asking for /favicon.ico. */}
        <link rel="icon" href="data:," />
        <link rel="preload" href="/fonts/SchibstedGrotesk.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: ANALYTICS }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
