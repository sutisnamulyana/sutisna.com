// Saves all published posts from Kontena to .content/posts.json, which the build reads.
// Fails on any error or on zero posts, so a problem in Kontena can never empty the site.
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { createKontenaClient } from '@sawala/kontena-client'

const file = '.content/posts.json'
rmSync(file, { force: true })
if (existsSync('.env.local')) process.loadEnvFile('.env.local')
const { KONTENA_PROJECT_ID: projectId, KONTENA_API_KEY: publicApiKey, KONTENA_BASE_URL: baseUrl } = process.env
if (!projectId || !publicApiKey) throw new Error('Set KONTENA_PROJECT_ID and KONTENA_API_KEY (see .env.example)')

const kontena = createKontenaClient({ projectId, publicApiKey, ...(baseUrl && { baseUrl }) })
const posts = []
let cursor
do {
  const page = await kontena.listCollection('post', { limit: 100, ...(cursor && { cursor }) })
  posts.push(...page.items)
  cursor = page.pagination.hasMore ? page.pagination.nextCursor : undefined
} while (cursor)
if (!posts.length) throw new Error('Kontena returned no posts; stopping so the live site stays as it is')

mkdirSync('.content', { recursive: true })
writeFileSync(file, JSON.stringify(posts))
console.log(`Fetched ${posts.length} posts from Kontena`)
