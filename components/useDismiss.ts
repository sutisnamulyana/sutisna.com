import { useEffect, useRef } from 'react'

/** Closes a <details> menu on a click outside it or on Escape. */
export function useDismiss() {
  const ref = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const click = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) ref.current.open = false }
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || !ref.current?.open) return
      ref.current.open = false
      ref.current.querySelector('summary')?.focus()
    }
    document.addEventListener('click', click)
    document.addEventListener('keydown', key)
    return () => { document.removeEventListener('click', click); document.removeEventListener('keydown', key) }
  }, [])
  return ref
}
