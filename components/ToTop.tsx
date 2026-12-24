'use client'
import { useEffect, useState } from 'react'

/** Shows past 1.5 screens, but only when scrolling up or at the end, so it never covers text being read. */
export function ToTop({ label }: { label: string }) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    let last = scrollY, up = false
    const update = () => {
      const y = scrollY, end = y + innerHeight > document.documentElement.scrollHeight - 160
      if (Math.abs(y - last) > 4) { up = y < last; last = y }
      setOn(y > innerHeight * 1.5 && (up || end))
    }
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => { removeEventListener('scroll', update); removeEventListener('resize', update) }
  }, [])
  const go = () => {
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    document.querySelector<HTMLElement>('.site .name')?.focus({ preventScroll: true })
  }
  return (
    <button className={on ? 'to-top on' : 'to-top'} type="button" aria-label={label} title={label} onClick={go}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
    </button>
  )
}
