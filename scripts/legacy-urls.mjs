// Adds redirect pages for old addresses that no longer have a page of their own.
// Kodena serves static files only, so these are small HTML pages that send visitors on.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { SHOWN, href } from '../lib/i18n.ts'

const redirects = new Map()
for (let n = 1; n <= 13; n++) redirects.set(`/${n}/index.html`, '/blog')
for (let n = 1; n <= 6; n++) redirects.set(`/blog/${n}/index.html`, '/blog')

// A translation can have its own slug. The post's other slugs then lead to it, so an address
// that showed the original before it was translated keeps working. Real pages always win.
const posts = JSON.parse(readFileSync('.content/posts.json', 'utf8')).map(p => p._row).filter(p => SHOWN.includes(p.locale))
for (const versions of Map.groupBy(posts, p => p.documentId).values()) {
  const original = versions.find(v => v.id === v.documentId) ?? versions[0]
  for (const lang of SHOWN) {
    const { slug } = versions.find(v => v.locale === lang) ?? original
    for (const v of versions) {
      const from = `${href(lang, `post-${v.slug}`)}.html`
      if (v.slug !== slug && !existsSync(join('out', from))) redirects.set(from, href(lang, `post-${slug}`))
    }
  }
}
redirects.set('/post-kerja-di-swedia-bersama-sutisna-duniawi-webinar.html', '/post-kerja-di-swedia-bersama-sutisna')

for (const [from, to] of redirects) {
  const file = join('out', from)
  if (existsSync(file)) throw new Error(`${from} already exists`)
  if (!existsSync(`out${to}.html`)) throw new Error(`${from} points to ${to}, which does not exist`)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, `<!doctype html>
<html><head><meta charset="utf-8"><title>Sutisna.com</title>
<link rel="canonical" href="https://sutisna.com${to}">
<meta http-equiv="refresh" content="0;url=${to}">
<script>location.replace(${JSON.stringify(to)} + location.hash)</script>
</head><body><a href="${to}">Sutisna.com${to}</a></body></html>
`)
}
console.log(`Added ${redirects.size} redirect pages`)
