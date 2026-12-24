// Adds redirect pages for addresses of the old site that no longer have a page of their own.
// Kodena serves static files only, so these are small HTML pages that send visitors on.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const redirects = new Map()
for (let n = 1; n <= 13; n++) redirects.set(`/${n}/index.html`, '/blog')
for (let n = 1; n <= 6; n++) redirects.set(`/blog/${n}/index.html`, '/blog')

// Posts that are not at the root any more: the English ones moved to /en.
const posts = JSON.parse(readFileSync('.content/posts.json', 'utf8'))
for (const { _row: { slug, locale } } of posts) {
  if (locale !== 'id' && existsSync(`out/${locale}/post-${slug}.html`) && !existsSync(`out/post-${slug}.html`)) {
    redirects.set(`/post-${slug}.html`, `/${locale}/post-${slug}`)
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
