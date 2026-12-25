'use client'
import { useEffect, useState } from 'react'
import { useDismiss } from './useDismiss'

/** Plain links only: nothing is loaded from these sites until one is picked. */
export function Share({ url, title, label, copy, copied, question }: {
  url: string; title: string; label: string; copy: string; copied: string; question: string
}) {
  const ref = useDismiss()
  const [done, setDone] = useState(false)
  useEffect(() => {
    if (!done) return
    const timer = setTimeout(() => setDone(false), 2000)
    return () => clearTimeout(timer)
  }, [done])
  const copyLink = async () => {
    try { await navigator.clipboard.writeText(url); setDone(true) } catch { prompt(copy, url) }
  }
  const u = encodeURIComponent(url), ask = encodeURIComponent(`${question} ${url}`)
  const links = [
    ['WhatsApp', `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`],
    ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
    ['X', `https://x.com/intent/post?text=${encodeURIComponent(title)}&url=${u}`],
    ['ChatGPT', `https://chatgpt.com/?hints=search&q=${ask}`],
    ['Claude', `https://claude.ai/new?q=${ask}`],
  ]
  return (
    <details className="share" ref={ref}>
      <summary>{label}</summary>
      <div>
        <button type="button" onClick={copyLink} aria-live="polite">{done ? copied : copy}</button>
        {links.map(([name, href]) => (
          <a key={name} href={href} target="_blank" rel="noopener" onClick={() => { ref.current!.open = false }}>{name}</a>
        ))}
      </div>
    </details>
  )
}
