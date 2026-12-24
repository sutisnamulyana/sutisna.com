'use client'
import { useEffect, useRef } from 'react'

/** Thin line at the top that is full when the end of the article reaches the bottom of the screen. */
export function Progress() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const article = document.querySelector('article')!
    const update = () => {
      const end = article.offsetTop + article.offsetHeight - innerHeight
      if (ref.current) ref.current.style.transform = `scaleX(${end > 0 ? Math.min(1, Math.max(0, scrollY / end)) : 1})`
    }
    const events = ['scroll', 'resize', 'load'] as const
    for (const e of events) addEventListener(e, update, { passive: true })
    update()
    return () => { for (const e of events) removeEventListener(e, update) }
  }, [])
  return <div className="progress" aria-hidden="true" ref={ref} />
}
