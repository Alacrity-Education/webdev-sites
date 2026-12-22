'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'

/** The navigation: a plain row on wide screens, a panel behind a button on narrow ones. */
export function Menu({ open, close, children }: { open: string; close: string; children: ReactNode }) {
  const [on, setOn] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!on) return
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOn(false)
        button.current?.focus()
      }
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [on])
  return (
    <>
      <button ref={button} className="menu-button" aria-expanded={on} aria-controls="meniu" onClick={() => setOn(!on)}>
        {on ? close : open}
      </button>
      <div id="meniu" className="menu" data-open={on || undefined}>{children}</div>
    </>
  )
}
