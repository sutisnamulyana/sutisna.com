'use client'
import { useEffect, useRef, useState } from 'react'

/** Table of contents: beside the text on wide screens, a closed box above it on small ones. */
export function Contents({ label, lang, headings }: { label: string; lang?: string; headings: { id: string; text: string }[] }) {
  const [on, setOn] = useState(false)
  const [current, setCurrent] = useState(-1)
  const small = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const heads = headings.map(h => document.getElementById(h.id)!), article = document.querySelector('article')!
    const update = () => {
      setOn(scrollY > 80)
      setCurrent(article.getBoundingClientRect().bottom <= innerHeight + 2
        ? heads.length - 1 : heads.findLastIndex(h => h.getBoundingClientRect().top < innerHeight * 0.3))
    }
    const events = ['scroll', 'resize', 'load'] as const
    for (const e of events) addEventListener(e, update, { passive: true })
    update()
    return () => { for (const e of events) removeEventListener(e, update) }
  }, [headings])
  const list = (onClick?: () => void) => (
    <ol lang={lang}>{headings.map((h, i) => <li key={h.id}><a href={`#${h.id}`} aria-current={i === current || undefined} onClick={onClick}>{h.text}</a></li>)}</ol>
  )
  return (
    <>
      <nav className={on ? 'toc on' : 'toc'} aria-label={label}><div><p>{label}</p>{list()}</div></nav>
      <details className="toc-small" ref={small}><summary>{label}</summary>{list(() => { small.current!.open = false })}</details>
    </>
  )
}
