'use client'
import { useEffect, useState } from 'react'
import { LOGOS } from './logos'
import { useDismiss } from './useDismiss'

const Line = ({ d }: { d: string }) => <svg className="line" viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>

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
  const groups: [keyof typeof LOGOS, string][][] = [
    [
      ['WhatsApp', `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`],
      ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
      ['X', `https://x.com/intent/post?text=${encodeURIComponent(title)}&url=${u}`],
    ],
    [
      ['ChatGPT', `https://chatgpt.com/?hints=search&q=${ask}`],
      ['Claude', `https://claude.ai/new?q=${ask}`],
    ],
  ]
  return (
    <details className="share" ref={ref}>
      <summary><Line d="M15 17l5-5-5-5M4 18v-2a4 4 0 0 1 4-4h12" />{label}</summary>
      <div>
        <button type="button" onClick={copyLink} aria-live="polite">
          <Line d={done ? 'M4.5 12.5l5 5 10-11' : 'M10 14a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 3.9l-1.2 1.2M14 10a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 20.1l1.2-1.2'} />{done ? copied : copy}
        </button>
        {groups.map(links => (
          <ul key={links[0][0]}>
            {links.map(([name, href]) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noopener" onClick={() => { ref.current!.open = false }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={LOGOS[name]} /></svg>{name}
                </a>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </details>
  )
}
